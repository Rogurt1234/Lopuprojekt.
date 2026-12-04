import { beforeAll, afterAll, afterEach, describe, it, expect, vi } from 'vitest';
import * as webPush from 'web-push';
import nodemailer from 'nodemailer';
import request from 'supertest';
import { db } from '../src/db/client.js';
import { config } from '../src/config.js';
import { seed } from '../src/db/seed.js';
import { createApp } from '../src/app.js';
import { pushEnabled, deliverNotification, sendEmail } from '../src/services/delivery.js';
vi.mock('web-push', () => ({ sendNotification: vi.fn() }));
const original = {
  VAPID_PUBLIC_KEY: config.VAPID_PUBLIC_KEY,
  VAPID_PRIVATE_KEY: config.VAPID_PRIVATE_KEY,
  VAPID_SUBJECT: config.VAPID_SUBJECT,
  SMTP_HOST: config.SMTP_HOST,
  SMTP_FROM: config.SMTP_FROM,
  SMTP_USER: config.SMTP_USER,
  SMTP_PASS: config.SMTP_PASS,
  MOCK_MODE: config.MOCK_MODE,
};
const app = createApp(),
  agent = request.agent(app).set('Origin', 'http://localhost:5173');
let userId = '';
beforeAll(async () => {
  await seed();
  const result = await agent
    .post('/api/v1/auth/register')
    .send({
      email: 'delivery@example.com',
      password: 'delivery-test-password',
      displayName: 'Delivery',
    })
    .expect(201);
  userId = result.body.user.id as string;
  await agent
    .put('/api/v1/me/preferences')
    .send({ notifications: { quietHours: { from: '00:00', to: '00:00' } } })
    .expect(200);
});
afterEach(() => {
  vi.restoreAllMocks();
  Object.assign(config, original);
});
afterAll(async () => {
  await db.$disconnect();
});
describe('optional outbound delivery', () => {
  it('keeps delivery off unless all configuration is supplied and blocks mock delivery', async () => {
    config.VAPID_PUBLIC_KEY = '';
    config.SMTP_HOST = '';
    expect(pushEnabled()).toBe(false);
    expect(await sendEmail('user@example.com', 'Daily', 'Body')).toBe(false);
    await deliverNotification({ userId, title: 'Test', body: 'Body' });
    config.SMTP_HOST = 'smtp.example.com';
    config.SMTP_FROM = 'hommik@example.com';
    config.MOCK_MODE = true;
    expect(await sendEmail('user@example.com', 'Daily', 'Body')).toBe(false);
  });
  it('accepts trusted opt-in subscriptions, retries delivery and removes expired subscriptions', async () => {
    config.VAPID_PUBLIC_KEY = 'configured-public-key';
    config.VAPID_PRIVATE_KEY = 'configured-private-key';
    config.VAPID_SUBJECT = 'mailto:owner@example.com';
    const endpoint = 'https://fcm.googleapis.com/fcm/send/delivery-test';
    const created = await agent
      .post('/api/v1/me/push-subscriptions')
      .send({ endpoint, keys: { p256dh: 'a'.repeat(87), auth: 'b'.repeat(22) } })
      .expect(201);
    expect(created.body.id).toBeTypeOf('string');
    const send = vi
      .spyOn(webPush, 'sendNotification')
      .mockRejectedValueOnce(new Error('temporary'))
      .mockResolvedValueOnce({ statusCode: 201, body: '', headers: {} });
    await deliverNotification({ userId, title: 'Price alert', body: 'Low price' });
    expect(send).toHaveBeenCalledTimes(2);
    send.mockRejectedValueOnce({ statusCode: 410 });
    await deliverNotification({ userId, title: 'Price alert', body: 'Low price' });
    expect(await db.pushSubscription.count({ where: { userId } })).toBe(0);
    await agent
      .post('/api/v1/me/push-subscriptions')
      .send({
        endpoint: 'https://127.0.0.1/internal',
        keys: { p256dh: 'a'.repeat(87), auth: 'b'.repeat(22) },
      })
      .expect(400);
  });
  it('retains inbox content when all push delivery attempts fail', async () => {
    config.VAPID_PUBLIC_KEY = 'configured-public-key';
    config.VAPID_PRIVATE_KEY = 'configured-private-key';
    config.VAPID_SUBJECT = 'mailto:owner@example.com';
    await db.pushSubscription.create({
      data: {
        userId,
        endpoint: 'https://fcm.googleapis.com/fcm/send/failure-test',
        p256dh: 'a'.repeat(87),
        auth: 'b'.repeat(22),
      },
    });
    vi.spyOn(webPush, 'sendNotification').mockRejectedValue(new Error('unavailable'));
    await deliverNotification({
      userId,
      title: 'Retained',
      body: 'Stored notification remains available',
    });
    expect(await db.pushSubscription.count({ where: { userId } })).toBe(1);
  });
  it('retries SMTP transient failures and reports permanent delivery failure without losing a digest', async () => {
    config.SMTP_HOST = 'smtp.example.com';
    config.SMTP_FROM = 'hommik@example.com';
    config.SMTP_USER = 'user';
    config.SMTP_PASS = 'private';
    const sendMail = vi
        .fn()
        .mockRejectedValueOnce(new Error('temporary'))
        .mockResolvedValueOnce({ accepted: ['reader@example.com'] }),
      close = vi.fn();
    vi.spyOn(nodemailer, 'createTransport').mockReturnValue({
      sendMail,
      close,
    } as unknown as ReturnType<typeof nodemailer.createTransport>);
    expect(await sendEmail('reader@example.com', 'Hommik', 'Stored digest')).toBe(true);
    expect(sendMail).toHaveBeenCalledTimes(2);
    expect(close).toHaveBeenCalledTimes(2);
    sendMail.mockRejectedValue(new Error('permanent'));
    expect(await sendEmail('reader@example.com', 'Hommik', 'Stored digest')).toBe(false);
    expect(close).toHaveBeenCalledTimes(4);
  });
});
