import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import request from 'supertest';
import { DateTime } from 'luxon';
import { db } from '../src/db/client.js';
import { config } from '../src/config.js';
import { createApp } from '../src/app.js';
import { seedDemo } from '../src/mocks/demo.js';
import { demoAccounts, demoReadyKey } from '../src/mocks/demo-world.js';
import { assertFrontendDemo } from '../src/mocks/demo-guard.js';
import { demoCatalogueSchema, demoParcelStatusSchema } from '../src/api/demo-types.js';
import { capabilitiesSchema } from '../src/api/capability-types.js';
import { openIntegration } from '../src/services/integration-crypto.js';
import { credentialScope } from '../src/services/calendars/credentials.js';
import { parcelDto } from '../src/services/households/parcels.js';
import { endpoints } from '../src/api/schemas.js';
import { CANONICAL_JSON, canonicalModel } from '../src/api/conventions/representation.js';

assertFrontendDemo();
const startedAt = new Date().toISOString();
const app = createApp();
const checks: { name: string; passed: true }[] = [];
async function check(name: string, work: () => Promise<void>) {
  await work();
  checks.push({ name, passed: true });
  console.log(JSON.stringify({ check: name, passed: true }));
}
const endpoint = endpoints.find((row) => row.method === 'get' && row.path === '/demo/catalog')!;
const noteId = 'demo-verification-' + randomUUID();
try {
  const users = await db.user.findMany({
    where: { email: { in: demoAccounts.map((account) => account.email) } },
  });
  assert.equal(users.length, 5);
  const mari = users.find((user) => user.email === 'mari@hommik.example')!;
  const admin = users.find((user) => user.email === 'admin@hommik.example')!;
  const family = await db.household.findFirstOrThrow({
    where: { ownerId: mari.id, origin: 'fixture' },
  });
  const generation = (await db.device.findUniqueOrThrow({ where: { id: 'fixture-wall-display' } }))
    .generation;
  await check(
    'five working persona logins, completed onboarding and private preview schemas',
    async () => {
      for (const user of users) {
        assert.equal(user.onboardingStatus, 'completed');
        const session = request.agent(app).set('Origin', 'http://localhost:5173');
        await session
          .post('/api/v1/auth/login')
          .send({ email: user.email, password: 'Hommik-demo-2026!' })
          .expect(200);
        const response = await session.get('/api/v1/demo/catalog').expect(200);
        const catalogue = demoCatalogueSchema.parse(response.body);
        assert.equal(catalogue.profile.userId, user.id);
        const parcels = catalogue.items.find((row) => row.id === 'parcels.tracking')!;
        assert.deepEqual(
          parcels.data.items.map((row) => row.status).sort(),
          [...demoParcelStatusSchema.options].sort(),
        );
        const capabilities = capabilitiesSchema.parse(
          (await session.get('/api/v1/capabilities?pageSize=200').expect(200)).body,
        );
        for (const id of [
          'solar.setup',
          'loan',
          'photos',
          'support.tickets',
          'support.rma',
          'referrals',
          'billing.subscription',
          'organization.management',
        ]) {
          const capability = capabilities.items.find((row) => row.id === id)!;
          assert.equal(capability.available, false);
          assert(capability.reasons.some((reason) => reason.code === 'NOT_IMPLEMENTED'));
        }
        assert.equal(response.headers['cache-control'], 'private, no-store');
        const canonical = await session
          .get('/api/v1/demo/catalog?lang=et')
          .set('Accept', CANONICAL_JSON)
          .expect(200);
        canonicalModel(endpoint).schema.parse(canonical.body);
        if (user.id === admin.id) await session.get('/api/v1/admin/users').expect(200);
        else await session.get('/api/v1/admin/users').expect(403);
      }
    },
  );
  await check(
    'three family members, eight devices, five generation-bound organisation screens',
    async () => {
      assert.equal(await db.householdMember.count({ where: { householdId: family.id } }), 3);
      assert.equal(
        await db.device.count({
          where: { OR: [{ id: 'fixture-wall-display' }, { id: { startsWith: 'demo-' } }] },
        }),
        8,
      );
      assert.equal(
        await db.device.count({
          where: {
            id: { in: ['fixture-wall-display', 'demo-office-display', 'demo-unpaired-display'] },
            ownerId: { not: null },
          },
        }),
        2,
      );
      assert.equal(
        (await db.device.findUniqueOrThrow({ where: { id: 'demo-unpaired-display' } })).ownerId,
        null,
      );
      const screens = await db.organizationDevice.findMany({
        where: { organizationId: 'demo-organization' },
        include: { device: true },
      });
      assert.equal(screens.length, 5);
      assert(
        screens.every(
          (screen) =>
            screen.device.ownerId === admin.id && screen.generation === screen.device.generation,
        ),
      );
      assert.equal(
        (await db.user.findUniqueOrThrow({ where: { email: 'maps@hommik.example' } }))
          .disabledAt === null,
        false,
      );
    },
  );
  await check(
    'integration, calendar and parcel secrets remain valid after ownership reassignment',
    async () => {
      const integrations = await db.homeIntegration.findMany({
        where: { userId: mari.id, origin: 'fixture' },
      });
      assert(integrations.length > 0);
      for (const row of integrations)
        assert(openIntegration(row.secret, `home:${mari.id}:${row.id}`));
      const calendars = await db.calendarConnection.findMany({
        where: { userId: mari.id, origin: 'fixture' },
      });
      assert(calendars.length > 0);
      for (const row of calendars) assert(openIntegration(row.secret, credentialScope(row)));
      const parcels = await db.parcelBookmark.findMany({
        where: { userId: mari.id, origin: 'fixture' },
      });
      assert(parcels.length > 0);
      for (const row of parcels) assert.equal(parcelDto(row).ownerId, mari.id);
    },
  );
  await check('thirty local days of prices, forecasts, engagement and priced savings', async () => {
    const from = DateTime.now().setZone('Europe/Tallinn').startOf('day').minus({ days: 29 });
    const prices = await db.electricityPrice.findMany({
      where: { area: 'ee', from: { gte: from.toJSDate() } },
      select: { from: true },
    });
    assert(
      new Set(
        prices.map((row) => DateTime.fromJSDate(row.from).setZone('Europe/Tallinn').toISODate()),
      ).size >= 30,
    );
    assert.equal(
      await db.forecastSnapshot.count({
        where: { id: { startsWith: 'demo-forecast-' }, origin: 'fixture' },
      }),
      30,
    );
    assert.equal(
      await db.deviceEngagement.count({ where: { id: { startsWith: 'demo-engagement-' } } }),
      30,
    );
    assert.equal(
      await db.automationEnergyDay.count({
        where: {
          ruleId: 'fixture-boiler-rule',
          date: { gte: from.toISODate()! },
          meterReadings: { gt: 0 },
        },
      }),
      30,
    );
    assert.equal(await db.article.count({ where: { origin: 'real' } }), 0);
  });
  await check('ordinary restarts preserve user edits and ownership generation', async () => {
    await db.householdNote.create({
      data: {
        id: noteId,
        householdId: family.id,
        authorId: mari.id,
        text: 'Verifier-owned custom note; preserve during restart and named seed refresh.',
      },
    });
    await db.user.update({ where: { id: mari.id }, data: { displayName: 'Mari edited locally' } });
    await seedDemo();
    assert.equal(
      (await db.user.findUniqueOrThrow({ where: { id: mari.id } })).displayName,
      'Mari edited locally',
    );
    assert(await db.householdNote.findUnique({ where: { id: noteId } }));
    assert.equal(
      (await db.device.findUniqueOrThrow({ where: { id: 'fixture-wall-display' } })).generation,
      generation,
    );
  });
  await check(
    'explicit repeat seed preserves unrelated records, ids, device generations and encrypted scopes',
    async () => {
      await seedDemo({ refresh: true });
      assert(await db.householdNote.findUnique({ where: { id: noteId } }));
      assert.equal(
        (await db.user.findUniqueOrThrow({ where: { id: mari.id } })).displayName,
        'Mari',
      );
      assert.equal(
        (await db.device.findUniqueOrThrow({ where: { id: 'fixture-wall-display' } })).generation,
        generation,
      );
      assert.equal(
        await db.organizationDevice.count({ where: { organizationId: 'demo-organization' } }),
        5,
      );
      assert.equal(
        (await db.apiCache.findUniqueOrThrow({ where: { key: demoReadyKey } })).origin,
        'fixture',
      );
      for (const row of await db.calendarConnection.findMany({ where: { userId: mari.id } }))
        assert(openIntegration(row.secret, credentialScope(row)));
    },
  );
  const file = 'verification/frontend-demo-world-' + Date.now() + '.json';
  await writeFile(
    file,
    JSON.stringify(
      {
        startedAt,
        finishedAt: new Date().toISOString(),
        mode: 'explicit isolated demo',
        databaseProvider: config.DATABASE_URL.startsWith('file:') ? 'sqlite' : 'postgresql',
        checks,
        synthetic: true,
        noProductionDomainAvailabilityClaim: true,
      },
      null,
      2,
    ) + '\n',
  );
  console.log(JSON.stringify({ passed: checks.length, total: checks.length, report: file }));
} finally {
  await db.householdNote.deleteMany({ where: { id: noteId } });
  await db.$disconnect();
}
