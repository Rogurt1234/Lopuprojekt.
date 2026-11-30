import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { db } from '../db/client.js';
import { databaseWrite } from '../db/write.js';
import { emailSchema } from '../validation.js';
import { AppError } from '../lib/errors.js';
import { clearSessionCookie, requireUser, startSession } from '../middleware/auth.js';
import { defaultPreferences, persistPreferences } from '../services/preferences.js';
import { config } from '../config.js';
import { closeUserStreams } from '../services/stream.js';
import {
  strongPassword,
  accountUser,
  issueAccountToken,
  tokenHash,
} from '../services/account-security.js';
import { mergeGuest } from '../services/onboarding.js';
const invalidHash = bcrypt.hashSync('hommik-dummy-password-compare', 12),
  guest = z
    .string()
    .regex(/^[a-f0-9]{64}$/)
    .optional();
export const authRouter = Router();
authRouter.post('/register', async (req, res) => {
  const input = z
    .object({
      email: emailSchema,
      password: strongPassword,
      displayName: z.string().trim().min(1).max(80),
      guestSessionId: guest,
    })
    .strict()
    .parse(req.body);
  if (await db.user.findUnique({ where: { email: input.email } }))
    throw new AppError(409, 'EMAIL_IN_USE', 'This email is already registered.');
  if (input.guestSessionId) {
    const g = await db.guestSession.findUnique({ where: { id: tokenHash(input.guestSessionId) } });
    if (!g || g.consumedAt || +g.expiresAt <= Date.now())
      throw new AppError(
        400,
        'GUEST_SESSION_INVALID',
        'Guest session expired or was already merged.',
      );
  }
  const passwordHash = await bcrypt.hash(input.password, 12),
    row = await databaseWrite(() =>
      db.user.create({
        data: {
          email: input.email,
          passwordHash,
          displayName: input.displayName,
          role: config.ADMIN_EMAILS.includes(input.email) ? 'admin' : 'user',
        },
      }),
    );
  await persistPreferences(row.id, await defaultPreferences());
  await mergeGuest(row.id, input.guestSessionId, true, res);
  const user = await accountUser(row.id);
  if (req.user) closeUserStreams(req.user.id);
  await startSession(row.id, res, req.sessionId, true);
  await issueAccountToken(row.id, 'verify');
  res.status(201).json({
    user,
    redirectTo: ['completed', 'skipped'].includes(user.onboardingStatus) ? '/' : '/alusta',
  });
});
authRouter.post('/login', async (req, res) => {
  const input = z
      .object({ email: emailSchema, password: z.string().min(1).max(1024), guestSessionId: guest })
      .strict()
      .parse(req.body),
    row = await db.user.findUnique({ where: { email: input.email } }),
    valid = await bcrypt.compare(input.password, row?.passwordHash ?? invalidHash);
  if (!row || !valid)
    throw new AppError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.');
  await mergeGuest(row.id, input.guestSessionId, false, res);
  if (req.user) closeUserStreams(req.user.id);
  await startSession(row.id, res, req.sessionId);
  res.json({ user: await accountUser(row.id), redirectTo: '/' });
});
authRouter.post('/logout', async (req, res) => {
  z.object({})
    .strict()
    .parse(req.body ?? {});
  if (req.sessionId)
    await databaseWrite(() => db.session.deleteMany({ where: { id: req.sessionId } }));
  if (req.user) closeUserStreams(req.user.id);
  clearSessionCookie(res);
  res.sendStatus(204);
});
authRouter.get('/me', requireUser, async (req, res) => {
  res.json({ user: await accountUser(req.user!.id), redirectTo: '/' });
});
authRouter.post('/verify-email', async (req, res) => {
  const { token } = z
    .object({ token: z.string().regex(/^[a-f0-9]{64}$/) })
    .strict()
    .parse(req.body);
  const userId = await databaseWrite(() =>
    db.$transaction(async (tx) => {
      const row = await tx.accountToken.findUnique({ where: { id: tokenHash(token) } });
      if (!row || row.kind !== 'verify' || +row.expiresAt <= Date.now())
        throw new AppError(400, 'TOKEN_INVALID', 'Verification link is invalid or expired.');
      await tx.accountToken.delete({ where: { id: row.id } });
      await tx.user.update({ where: { id: row.userId }, data: { emailVerified: true } });
      return row.userId;
    }),
  );
  res.json({ user: await accountUser(userId), verified: true });
});
for (const path of ['/forgot', '/resend-verification'])
  authRouter.post(path, async (req, res) => {
    const { email } = z.object({ email: emailSchema }).strict().parse(req.body),
      row = await db.user.findUnique({
        where: { email },
        select: { id: true, emailVerified: true },
      });
    if (row && (path === '/forgot' || !row.emailVerified))
      await issueAccountToken(row.id, path === '/forgot' ? 'reset' : 'verify');
    res.status(202).json({ accepted: true });
  });
authRouter.post('/reset', async (req, res) => {
  const { token, password } = z
      .object({ token: z.string().regex(/^[a-f0-9]{64}$/), password: strongPassword })
      .strict()
      .parse(req.body),
    passwordHash = await bcrypt.hash(password, 12),
    userId = await databaseWrite(() =>
      db.$transaction(async (tx) => {
        const row = await tx.accountToken.findUnique({ where: { id: tokenHash(token) } });
        if (!row || row.kind !== 'reset' || +row.expiresAt <= Date.now())
          throw new AppError(400, 'TOKEN_INVALID', 'Reset link is invalid or expired.');
        await tx.accountToken.deleteMany({ where: { userId: row.userId, kind: 'reset' } });
        await tx.user.update({ where: { id: row.userId }, data: { passwordHash } });
        await tx.session.deleteMany({ where: { userId: row.userId } });
        return row.userId;
      }),
    );
  closeUserStreams(userId);
  clearSessionCookie(res);
  res.json({ reset: true });
});
