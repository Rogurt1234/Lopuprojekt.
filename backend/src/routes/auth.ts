import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { db } from '../db/client.js';
import { emailSchema, passwordSchema } from '../validation.js';
import { AppError } from '../lib/errors.js';
import { clearSessionCookie, requireUser, startSession } from '../middleware/auth.js';
import { defaultPreferences } from '../services/preferences.js';
import { config } from '../config.js';
import { closeUserStreams } from '../services/stream.js';

const publicUser = { id: true, email: true, displayName: true } as const;
const invalidHash = bcrypt.hashSync('hommik-dummy-password-compare', 12);
export const authRouter = Router();
authRouter.post('/register', async (req, res) => {
  const input = z
    .object({
      email: emailSchema,
      password: passwordSchema,
      displayName: z.string().trim().min(1).max(80),
    })
    .strict()
    .parse(req.body);
  if (await db.user.findUnique({ where: { email: input.email } }))
    throw new AppError(409, 'EMAIL_IN_USE', 'This email is already registered.');
  const passwordHash = await bcrypt.hash(input.password, 12);
  const defaults = await defaultPreferences();
  const { city, ...preferences } = defaults;
  const user = await db.user.create({
    data: {
      email: input.email,
      passwordHash,
      displayName: input.displayName,
      role: config.ADMIN_EMAILS.includes(input.email) ? 'admin' : 'user',
      preferences: { create: { ...preferences, cityId: city.id } },
    },
    select: publicUser,
  });
  if (req.user) closeUserStreams(req.user.id);
  await startSession(user.id, res, req.sessionId);
  res.status(201).json({ user });
});
authRouter.post('/login', async (req, res) => {
  const input = z.object({ email: emailSchema, password: passwordSchema }).strict().parse(req.body);
  const row = await db.user.findUnique({ where: { email: input.email } });
  const valid = await bcrypt.compare(input.password, row?.passwordHash ?? invalidHash);
  if (!row || !valid)
    throw new AppError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.');
  if (req.user) closeUserStreams(req.user.id);
  await startSession(row.id, res, req.sessionId);
  res.json({ user: { id: row.id, email: row.email, displayName: row.displayName } });
});
authRouter.post('/logout', async (req, res) => {
  z.object({})
    .strict()
    .parse(req.body ?? {});
  if (req.sessionId) await db.session.deleteMany({ where: { id: req.sessionId } });
  if (req.user) closeUserStreams(req.user.id);
  clearSessionCookie(res);
  res.sendStatus(204);
});
authRouter.get('/me', requireUser, (req, res) => {
  z.object({}).strict().parse(req.query);
  res.json({ user: req.user });
});
