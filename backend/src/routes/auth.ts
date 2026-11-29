import { Router } from 'express';
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { db } from '../db/client.js';
import { emailSchema, passwordSchema } from '../validation.js';
import { AppError } from '../lib/errors.js';
import { clearSessionCookie, requireUser, startSession } from '../middleware/auth.js';
import { defaultPreferences } from '../services/preferences.js';

const publicUser = { id: true, email: true, displayName: true } as const;
const invalidHash = bcrypt.hashSync('hommik-dummy-password-compare', 12);
const limit = () =>
  rateLimit({
    windowMs: 15 * 60_000,
    limit: 20,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
      error: {
        code: 'RATE_LIMITED',
        message: 'Too many authentication attempts. Please try again later.',
      },
    },
  });
export const authRouter = Router();
authRouter.post('/register', limit(), async (req, res) => {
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
      preferences: { create: { ...preferences, cityId: city.id } },
    },
    select: publicUser,
  });
  await startSession(user.id, res, req.sessionId);
  res.status(201).json({ user });
});
authRouter.post('/login', limit(), async (req, res) => {
  const input = z.object({ email: emailSchema, password: passwordSchema }).strict().parse(req.body);
  const row = await db.user.findUnique({ where: { email: input.email } });
  const valid = await bcrypt.compare(input.password, row?.passwordHash ?? invalidHash);
  if (!row || !valid)
    throw new AppError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.');
  await startSession(row.id, res, req.sessionId);
  res.json({ user: { id: row.id, email: row.email, displayName: row.displayName } });
});
authRouter.post('/logout', async (req, res) => {
  z.object({})
    .strict()
    .parse(req.body ?? {});
  if (req.sessionId) await db.session.deleteMany({ where: { id: req.sessionId } });
  clearSessionCookie(res);
  res.sendStatus(204);
});
authRouter.get('/me', requireUser, (req, res) => {
  z.object({}).strict().parse(req.query);
  res.json({ user: req.user });
});
