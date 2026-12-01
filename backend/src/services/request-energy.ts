import type { Request } from 'express';
import { z } from 'zod';
import { db } from '../db/client.js';
import { tokenHash } from './account-security.js';
import { energySettingsSchema, type EnergySettings } from '../api/energy-types.js';

export async function guestEnergy(req: Request): Promise<EnergySettings | undefined> {
  const cookies: unknown = req.cookies;
  const parsed = z.object({ hommik_guest: z.string().regex(/^[a-f0-9]{64}$/) }).safeParse(cookies);
  if (!parsed.success) return;
  const row = await db.guestSession.findUnique({
    where: { id: tokenHash(parsed.data.hommik_guest) },
    select: { preferences: true, consumedAt: true, expiresAt: true },
  });
  if (!row || row.consumedAt || +row.expiresAt <= Date.now()) return;
  const preferences = z
    .object({ energy: energySettingsSchema.extend({ paysForElectricity: z.boolean() }) })
    .safeParse(row.preferences);
  if (!preferences.success) return;
  const { paysForElectricity: _, ...settings } = preferences.data.energy;
  return settings;
}
