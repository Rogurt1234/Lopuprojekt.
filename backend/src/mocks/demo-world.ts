import bcrypt from 'bcryptjs';
import { randomBytes } from 'node:crypto';
import { DateTime } from 'luxon';
import { db } from '../db/client.js';
import { assertFrontendDemo } from './demo-guard.js';
import { tokenHash } from '../services/account-security.js';
import { defaultDisplaySettings } from '../api/device-types.js';
import { defaultPreferences, persistPreferences } from '../services/preferences.js';
import { transferDemoFixtures } from './demo-ownership.js';
import { seedDemoPreview } from './demo-previews.js';
import { seedDemoHistory } from './demo-history.js';
import { writeCache } from '../services/cache.js';

export const demoAccounts = [
  { email: 'mari@hommik.example', displayName: 'Mari', role: 'user', kind: 'family' },
  { email: 'juri@hommik.example', displayName: 'Jüri', role: 'user', kind: 'family' },
  { email: 'liis@hommik.example', displayName: 'Liis', role: 'user', kind: 'family' },
  { email: 'kati@hommik.example', displayName: 'Kati', role: 'user', kind: 'single' },
  {
    email: 'admin@hommik.example',
    displayName: 'Demo administraator',
    role: 'admin',
    kind: 'organization-admin',
  },
] as const;
export const demoReadyKey = 'system:demo:v28:ready';

async function seedDevice(
  id: string,
  ownerId: string | null,
  name: string,
  orientation: 'portrait' | 'landscape',
) {
  const previous = await db.device.findUnique({ where: { id } });
  const generation = previous
    ? previous.generation + Number(previous.ownerId !== ownerId)
    : Number(ownerId !== null);
  const settings = {
    ...defaultDisplaySettings(
      orientation === 'portrait' ? undefined : { widthPx: 1280, heightPx: 720, diagonalInch: 10 },
    ),
    orientation,
  };
  const data = {
    ownerId,
    generation,
    name,
    room: name,
    settings,
    lastSeenAt: ownerId ? new Date() : null,
  };
  if (previous && previous.ownerId !== ownerId) {
    await db.devicePlan.deleteMany({ where: { deviceId: id } });
    await db.deviceAction.deleteMany({ where: { deviceId: id } });
    await db.shortLink.deleteMany({ where: { deviceId: id } });
  }
  await db.device.upsert({
    where: { id },
    create: {
      id,
      ...data,
      serialHash: tokenHash('serial:' + id),
      serialSuffix: 'DEMO',
      tokenHash: tokenHash(randomBytes(32).toString('hex')),
    },
    update: data,
  });
  return id;
}

export async function seedFrontendDemo() {
  assertFrontendDemo();
  const now = DateTime.now().setZone('Europe/Tallinn');
  const passwordHash = await bcrypt.hash('Hommik-demo-2026!', 12);
  const users = [];
  for (const account of demoAccounts) {
    const data = {
      displayName: account.displayName,
      role: account.role,
      passwordHash,
      emailVerified: true,
      disabledAt: null,
      onboardingStatus: 'completed',
      onboardingCompletedAt: now.toJSDate(),
    };
    const user = await db.user.upsert({
      where: { email: account.email },
      create: { email: account.email, ...data },
      update: data,
    });
    const defaults = await defaultPreferences();
    await persistPreferences(user.id, defaults);
    users.push({ ...user, kind: account.kind });
  }
  const mari = users[0]!,
    kati = users[3]!,
    admin = users[4]!;
  const technical = await db.user.findUniqueOrThrow({ where: { email: 'maps@hommik.example' } });
  await transferDemoFixtures(technical.id, mari.id);
  const family = await db.household.findFirstOrThrow({
    where: { ownerId: mari.id, origin: 'fixture' },
  });
  for (const user of users.filter((user) => user.kind === 'family'))
    await db.householdMember.upsert({
      where: { householdId_userId: { householdId: family.id, userId: user.id } },
      create: { householdId: family.id, userId: user.id },
      update: {},
    });
  await db.household.update({ where: { id: family.id }, data: { name: 'Tamme pere' } });
  await db.user.update({ where: { id: technical.id }, data: { disabledAt: now.toJSDate() } });
  await db.session.deleteMany({ where: { userId: technical.id } });
  const kitchen = await seedDevice('fixture-wall-display', mari.id, 'Köögi ekraan', 'portrait');
  await seedDevice('demo-office-display', kati.id, 'Kodukontor', 'landscape');
  await seedDevice('demo-unpaired-display', null, 'Sidumata ekraan', 'portrait');
  await db.householdDevice.upsert({
    where: { deviceId: kitchen },
    create: { deviceId: kitchen, householdId: family.id, userId: mari.id },
    update: { householdId: family.id, userId: mari.id },
  });
  const organization = await db.organization.upsert({
    where: { id: 'demo-organization' },
    create: { id: 'demo-organization', name: 'Hommiku Kontor', active: true },
    update: { name: 'Hommiku Kontor', active: true },
  });
  await db.organizationMember.upsert({
    where: { organizationId_userId: { organizationId: organization.id, userId: admin.id } },
    create: {
      organizationId: organization.id,
      userId: admin.id,
      role: 'owner',
      verifiedAt: now.toJSDate(),
    },
    update: { active: true, role: 'owner', verifiedAt: now.toJSDate() },
  });
  const screenIds = [];
  for (let index = 1; index <= 5; index++) {
    const id = await seedDevice(
      'demo-org-screen-' + index,
      admin.id,
      'Kontori ekraan ' + index,
      'landscape',
    );
    const device = await db.device.findUniqueOrThrow({ where: { id } });
    await db.organizationDevice.upsert({
      where: { deviceId: id },
      create: { deviceId: id, organizationId: organization.id, generation: device.generation },
      update: { organizationId: organization.id, generation: device.generation },
    });
    screenIds.push(id);
  }
  for (const user of users) {
    for (const read of [false, true]) {
      const id = `demo-notification-${user.id}-${read}`;
      const data = {
        userId: user.id,
        type: 'digest',
        title: 'Demo: sinu hommik on valmis',
        body: 'Näidisandmed kasutajaliidese katsetamiseks.',
        deliveryDate: now.toISODate()!,
        readAt: read ? now.toJSDate() : null,
      };
      await db.notification.upsert({ where: { id }, create: { id, ...data }, update: data });
    }
    await seedDemoPreview(
      user.id,
      user.kind,
      user.id === mari.id ? kitchen : user.id === admin.id ? screenIds[0]! : null,
      user.id === admin.id
        ? { id: organization.id, name: organization.name, role: 'owner', screenIds }
        : null,
      now,
    );
  }
  await seedDemoHistory(kitchen, now);
  await writeCache(
    demoReadyKey,
    {
      version: 28,
      completedAt: now.toUTC().toISO(),
      users: users.map(({ id, email }) => ({ id, email })),
      organizationId: organization.id,
      deviceIds: [kitchen, 'demo-office-display', 'demo-unpaired-display', ...screenIds],
      warnings: [
        'SYNTHETIC_DEMO_NOT_REAL_OBSERVATIONS',
        'PENDING_DOMAINS_ARE_READ_ONLY_PREVIEWS',
        'PARCEL_TRACKING_IS_MANUAL_ONLY',
      ],
    },
    365 * 86400000,
    'fixture',
  );
}
