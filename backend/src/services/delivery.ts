import * as webPush from 'web-push';
import nodemailer from 'nodemailer';
import { setTimeout as delay } from 'node:timers/promises';
import { config } from '../config.js';
import { db } from '../db/client.js';
import { logger } from '../logger.js';
import { DateTime } from 'luxon';
import { Agent } from 'node:https';
import { publicDestination } from '../lib/public-url.js';
import { withCircuit } from '../lib/circuit.js';
import { withOutboundDeadline } from '../lib/deadline.js';
export const pushEnabled = () =>
  Boolean(
    config.VAPID_PUBLIC_KEY &&
      config.VAPID_PRIVATE_KEY &&
      config.VAPID_SUBJECT &&
      !config.MOCK_MODE,
  );
export async function deliverNotification(notification: {
  id?: string;
  type?: string;
  userId: string;
  title: string;
  body: string;
}) {
  if (notification.id) {
    await (await import('./notifications.js')).publishUnread(notification.userId);
    if (notification.type !== 'digest')
      await (await import('./notification-email.js')).queueNotificationEmail(notification.id);
  }
  if (!pushEnabled()) return;
  if (
    !(await (
      await import('./flags/index.js')
    ).featureEnabled('integration.web-push', { userId: notification.userId }))
  )
    return;
  const preferences = await (await import('./preferences.js')).getPreferences(notification.userId),
    time = DateTime.now().setZone(preferences.location.timezone).toFormat('HH:mm'),
    quiet = preferences.notifications.quietHours;
  if (
    quiet.from !== quiet.to &&
    (quiet.from > quiet.to
      ? time >= quiet.from || time < quiet.to
      : time >= quiet.from && time < quiet.to)
  )
    return;
  const subscriptions = await db.pushSubscription.findMany({
    where: { userId: notification.userId },
  });
  for (const subscription of subscriptions)
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        await withCircuit(subscription.endpoint, () =>
          withOutboundDeadline(async (signal) => {
            const { address } = await publicDestination(subscription.endpoint, signal);
            signal.throwIfAborted();
            const agent = new Agent({
              lookup: (_host, options, callback) => {
                if (options.all) callback(null, [address]);
                else callback(null, address.address, address.family);
              },
            });
            const close = () => agent.destroy();
            signal.addEventListener('abort', close, { once: true });
            try {
              await webPush.sendNotification(
                {
                  endpoint: subscription.endpoint,
                  keys: { p256dh: subscription.p256dh, auth: subscription.auth },
                },
                JSON.stringify({ title: notification.title, body: notification.body }),
                {
                  timeout: 8000,
                  agent,
                  TTL: 3600,
                  vapidDetails: {
                    subject: config.VAPID_SUBJECT,
                    publicKey: config.VAPID_PUBLIC_KEY,
                    privateKey: config.VAPID_PRIVATE_KEY,
                  },
                },
              );
            } finally {
              signal.removeEventListener('abort', close);
              agent.destroy();
            }
          }),
        );
        break;
      } catch (error) {
        const expired =
          typeof error === 'object' &&
          error !== null &&
          'statusCode' in error &&
          [404, 410].includes(Number(error.statusCode));
        if (expired) {
          await db.pushSubscription.deleteMany({ where: { id: subscription.id } });
          break;
        }
        if (attempt === 1)
          logger.warn(
            { subscriptionId: subscription.id },
            'Push delivery failed; notification remains in inbox',
          );
        else await delay(300);
      }
    }
}
export async function sendEmail(
  to: string,
  subject: string,
  text: string,
  messageId?: string,
  userId?: string,
) {
  if (!config.SMTP_HOST || !config.SMTP_FROM || config.MOCK_MODE) return false;
  if (
    !(await (
      await import('./flags/index.js')
    ).featureEnabled('integration.email', userId ? { userId } : undefined))
  )
    return false;
  const transport = nodemailer.createTransport({
    host: config.SMTP_HOST,
    port: config.SMTP_PORT,
    secure: config.SMTP_SECURE,
    auth: config.SMTP_USER ? { user: config.SMTP_USER, pass: config.SMTP_PASS } : undefined,
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 8000,
  });
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      await withCircuit('https://' + config.SMTP_HOST, () =>
        withOutboundDeadline((signal) =>
          transport.sendMail({
            from: config.SMTP_FROM,
            to,
            subject,
            text,
            signal,
            ...(messageId ? { messageId } : {}),
          }),
        ),
      );
      transport.close();
      return true;
    } catch {
      if (attempt === 1) {
        transport.close();
        logger.warn('SMTP email delivery failed');
        return false;
      }
      await delay(300);
    }
  }
  return false;
}
