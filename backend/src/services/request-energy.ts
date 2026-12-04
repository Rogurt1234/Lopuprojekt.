import type { Request } from 'express';
import { z } from 'zod';
import { db } from '../db/client.js';
import { tokenHash } from './account-security.js';
import { energySettingsSchema, type EnergySettings } from '../api/energy-types.js';

const guests = new WeakMap<Request, Promise<unknown>>();
export function guestPreferences(req: Request): Promise<unknown> {
  let result = guests.get(req);
  if (!result) {
    result = readGuestPreferences(req);
    guests.set(req, result);
  }
  return result;
}
async function readGuestPreferences(req: Request): Promise<unknown> {
  const cookies: unknown = req.cookies;
  const parsed = z.object({ hommik_guest: z.string().regex(/^[a-f0-9]{64}$/) }).safeParse(cookies);
  if (!parsed.success) return;
  const row = await db.guestSession.findUnique({
    where: { id: tokenHash(parsed.data.hommik_guest) },
    select: { preferences: true, consumedAt: true, expiresAt: true },
  });
  if (!row || row.consumedAt || +row.expiresAt <= Date.now()) return;
  return row.preferences;
}
export async function guestEnergy(req: Request): Promise<EnergySettings | undefined> {
  const preferences = z
    .object({ energy: energySettingsSchema.extend({ paysForElectricity: z.boolean() }) })
    .safeParse(await guestPreferences(req));
  if (!preferences.success) return;
  const { paysForElectricity: _, ...settings } = preferences.data.energy;
  return settings;
}
