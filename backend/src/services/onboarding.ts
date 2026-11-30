import type { Request, Response } from 'express';
import type { Prisma } from '@prisma/client';
import { z } from 'zod';
import { db } from '../db/client.js';
import { databaseWrite } from '../db/write.js';
import { config } from '../config.js';
import { AppError } from '../lib/errors.js';
import {
  steps,
  statusSchema,
  stepSchema,
  type PreferencesDocument,
} from '../api/preferences-types.js';
import {
  defaultPreferences,
  getPreferences,
  normalizePreferences,
  updatePreferences,
  applyPreferenceEffects,
} from './preferences.js';
import { tokenHash, secretToken } from './account-security.js';
const cookie = 'hommik_guest',
  options = {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: config.NODE_ENV === 'production',
    path: '/api/v1',
  };
const progressSchema = z.object({ completed: z.array(stepSchema), skipped: z.array(stepSchema) });
const terminal = (s: string) => s === 'completed' || s === 'skipped';
export async function onboardingSubject(req: Request, res: Response) {
  if (req.user) {
    const user = await db.user.findUniqueOrThrow({ where: { id: req.user.id } });
    return {
      userId: user.id,
      guestId: null,
      token: null,
      status: statusSchema.parse(user.onboardingStatus),
      progress: user.onboardingProgress,
      preferences: await getPreferences(user.id),
    };
  }
  let token: unknown = (req.cookies as Record<string, unknown> | undefined)?.[cookie];
  let row =
    typeof token === 'string' && /^[a-f0-9]{64}$/.test(token)
      ? await db.guestSession.findUnique({ where: { id: tokenHash(token) } })
      : null;
  if (!row || row.consumedAt || +row.expiresAt <= Date.now()) {
    token = secretToken();
    const preferences = await defaultPreferences();
    row = await databaseWrite(() =>
      db.guestSession.create({
        data: {
          id: tokenHash(String(token)),
          preferences: preferences as Prisma.InputJsonValue,
          expiresAt: new Date(Date.now() + 30 * 86400000),
        },
      }),
    );
    res.cookie(cookie, token, { ...options, maxAge: 30 * 86400000 });
  }
  return {
    userId: null,
    guestId: row.id,
    token: String(token),
    status: statusSchema.parse(row.status),
    progress: row.progress,
    preferences: await normalizePreferences(
      await defaultPreferences(),
      row.preferences as Record<string, unknown>,
    ),
  };
}
type Subject = Awaited<ReturnType<typeof onboardingSubject>>;
function progress(subject: Subject) {
  const old = progressSchema.safeParse(subject.progress),
    done = old.success ? old.data.completed : [],
    skipped = old.success ? old.data.skipped : [];
  const conditions = {
    energy:
      subject.preferences.features.enabled.includes('electricity') &&
      subject.preferences.energy.paysForElectricity,
    markets: subject.preferences.features.enabled.includes('markets'),
    map: subject.preferences.features.enabled.includes('map'),
    transport: subject.preferences.features.enabled.includes('transport'),
  };
  return {
    completed: [...new Set(done)],
    skipped: steps.filter(
      (s) =>
        (!(s in conditions) && skipped.includes(s)) ||
        (s in conditions && !conditions[s as keyof typeof conditions]),
    ),
  };
}
export async function onboardingState(subject: Subject, req: Request, consumePrompt = false) {
  const p = progress(subject);
  let shouldPrompt = false;
  if (!terminal(subject.status) && consumePrompt) {
    if (subject.userId && req.sessionId) {
      const claim = await databaseWrite(() =>
        db.session.updateMany({
          where: { id: req.sessionId, onboardingEligible: true },
          data: { onboardingEligible: false },
        }),
      );
      shouldPrompt = claim.count === 1;
    } else if (subject.guestId) {
      const claim = await databaseWrite(() =>
        db.guestSession.updateMany({
          where: { id: subject.guestId, promptedAt: null },
          data: { promptedAt: new Date() },
        }),
      );
      shouldPrompt = claim.count === 1;
    }
  }
  return {
    status: subject.status,
    currentStep: terminal(subject.status)
      ? null
      : (steps.find((s) => !p.completed.includes(s) && !p.skipped.includes(s)) ?? null),
    completedSteps: p.completed,
    skippedSteps: p.skipped,
    shouldPrompt,
    guestSessionId: subject.token,
  };
}
export async function saveOnboarding(
  subject: Subject,
  req: Request,
  step?: (typeof steps)[number],
  data?: Record<string, unknown>,
  finish?: 'completed' | 'skipped',
) {
  let prefs = step
    ? await normalizePreferences(subject.preferences, { [step]: data ?? {} })
    : subject.preferences;
  subject.preferences = prefs;
  const p = progress(subject);
  if (step && !p.completed.includes(step)) p.completed.push(step);
  let status = subject.status;
  if (!terminal(status)) status = finish ?? 'in_progress';
  if (subject.userId) {
    prefs = await updatePreferences(subject.userId, step ? { [step]: data ?? {} } : {});
    subject.preferences = prefs;
    await databaseWrite(() =>
      db.$transaction(async (tx) => {
        const current = await tx.user.findUniqueOrThrow({ where: { id: subject.userId! } });
        const wasTerminal = terminal(current.onboardingStatus);
        const prior = progressSchema.safeParse(current.onboardingProgress);
        if (prior.success) p.completed = [...new Set([...prior.data.completed, ...p.completed])];
        if (wasTerminal) status = statusSchema.parse(current.onboardingStatus);
        return tx.user.update({
          where: { id: subject.userId },
          data: {
            onboardingStatus: status,
            onboardingProgress: p,
            ...(status === 'completed' && !wasTerminal
              ? { onboardingCompletedAt: new Date() }
              : {}),
            ...(status === 'skipped' && !wasTerminal ? { onboardingSkippedAt: new Date() } : {}),
          },
        });
      }),
    );
  } else
    await databaseWrite(() =>
      db.$transaction(async (tx) => {
        const current = await tx.guestSession.findUniqueOrThrow({
          where: { id: subject.guestId! },
        });
        if (current.consumedAt)
          throw new AppError(400, 'GUEST_SESSION_INVALID', 'Guest session was already merged.');
        if (terminal(current.status)) status = statusSchema.parse(current.status);
        return tx.guestSession.update({
          where: { id: subject.guestId! },
          data: { preferences: prefs as Prisma.InputJsonValue, status, progress: p },
        });
      }),
    );
  subject.status = status;
  subject.progress = p;
  const state = await onboardingState(subject, req);
  return { preferences: prefs, onboarding: state, nextStep: state.currentStep };
}
function unionMerge(account: unknown, guest: unknown): unknown {
  if (Array.isArray(account) && Array.isArray(guest)) return [...new Set([...account, ...guest])];
  if (
    account &&
    guest &&
    typeof account === 'object' &&
    typeof guest === 'object' &&
    !Array.isArray(account) &&
    !Array.isArray(guest)
  ) {
    const result = { ...account } as Record<string, unknown>;
    for (const [k, v] of Object.entries(guest))
      if (k in result) result[k] = unionMerge(result[k], v);
    return result;
  }
  return account;
}
export async function mergeGuest(
  userId: string,
  raw: string | undefined,
  newAccount: boolean,
  res: Response,
) {
  if (!raw) return;
  const guest = await db.guestSession.findUnique({ where: { id: tokenHash(raw) } });
  if (!guest || guest.consumedAt || +guest.expiresAt <= Date.now())
    throw new AppError(
      400,
      'GUEST_SESSION_INVALID',
      'Guest session expired or was already merged.',
    );
  const account = await getPreferences(userId),
    incoming = guest.preferences as Record<string, unknown>;
  const merged = newAccount ? incoming : (unionMerge(account, incoming) as Record<string, unknown>);
  if (!newAccount) {
    const features = (merged as PreferencesDocument).features;
    features.enabled = features.enabled.filter((p) => !account.features.hidden.includes(p));
    features.hidden = features.hidden.filter(
      (p) => !account.features.enabled.includes(p) && !features.enabled.includes(p),
    );
    (merged as PreferencesDocument).map.defaultView = account.map.defaultView;
  }
  const {
    city: _city,
    sources: _sources,
    topics: _topics,
    watchlist: _watchlist,
    layout: _layout,
    language: _language,
    digestEmailEnabled: _digest,
    ...canonical
  } = merged;
  const preferences = await normalizePreferences(account, canonical),
    { paysForElectricity: _, ...energy } = preferences.energy;
  await databaseWrite(() =>
    db.$transaction(async (tx) => {
      const used = await tx.guestSession.updateMany({
        where: { id: guest.id, consumedAt: null, expiresAt: { gt: new Date() } },
        data: { consumedAt: new Date() },
      });
      if (used.count !== 1)
        throw new AppError(400, 'GUEST_SESSION_INVALID', 'Guest session was already merged.');
      await tx.preferences.update({
        where: { userId },
        data: {
          document: preferences as Prisma.InputJsonValue,
          energy,
          cityId: preferences.city.id,
          sources: preferences.sources,
          topics: preferences.topics,
          watchlist: preferences.watchlist,
          layout: preferences.layout,
          language: preferences.language,
          readingHistoryEnabled: preferences.readingHistoryEnabled,
          digestEmailEnabled: preferences.digestEmailEnabled,
          revision: { increment: 1 },
        },
      });
      if (newAccount) {
        const status = statusSchema.parse(guest.status);
        await tx.user.update({
          where: { id: userId },
          data: {
            onboardingStatus: status,
            onboardingProgress: guest.progress ?? undefined,
            onboardingCompletedAt: status === 'completed' ? new Date() : null,
            onboardingSkippedAt: status === 'skipped' ? new Date() : null,
          },
        });
      }
      await applyPreferenceEffects(tx, userId, preferences);
    }),
  );
  res.clearCookie(cookie, options);
}
