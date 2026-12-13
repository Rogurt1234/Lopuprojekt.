import bcrypt from 'bcryptjs';
import { DateTime } from 'luxon';
import { db } from '../db/client.js';
import { config } from '../config.js';
import { seed } from '../db/seed.js';
import { loadFixtures } from './fixtures.js';
import {
  defaultPreferences,
  normalizePreferences,
  persistPreferences,
} from '../services/preferences.js';
import { ZONE } from '../lib/time.js';
import { assertFixtureDatabase } from '../../scripts/test-environment.mjs';
import { assertFrontendDemo } from './demo-guard.js';
import { loadDemoImageFixtures } from './v35-images.js';
import { loadClientErrorFixtures } from './v36-client-errors.js';
export async function seedDemo(options: { refresh?: boolean } = {}) {
  if (!config.MOCK_MODE || config.NODE_ENV === 'production')
    throw new Error(
      'Demo seeding requires the isolated demo.db or mock.db database and refuses production.',
    );
  assertFixtureDatabase({
    ...process.env,
    MOCK_MODE: String(config.MOCK_MODE),
    NODE_ENV: config.NODE_ENV,
    DATABASE_URL: config.DATABASE_URL,
  });
  if (config.DEMO_MODE) assertFrontendDemo();
  if (config.DEMO_MODE && !options.refresh) {
    const marker = await db.apiCache.findUnique({ where: { key: 'system:demo:v28:ready' } });
    if (marker) {
      if (
        marker.origin !== 'fixture' ||
        !marker.payload ||
        typeof marker.payload !== 'object' ||
        Array.isArray(marker.payload) ||
        marker.payload.version !== 28
      )
        throw new Error(
          'Invalid demo completion marker; data preserved. Run seed:demo explicitly to repair.',
        );
      await loadDemoImageFixtures();
      await loadClientErrorFixtures();
      return;
    }
  }
  await seed();
  await loadFixtures();
  const defaults = await defaultPreferences();
  const demoPreferences = await normalizePreferences(defaults, {
    features: { enabled: [...defaults.features.enabled, 'markets'] },
    markets: { watchlist: ['TAL1T', 'AAPL'] },
  });
  const passwordHash = await bcrypt.hash('Hommik-demo-2026!', 12);
  for (const [email, displayName, role] of [
    ['mari@hommik.example', 'Mari', 'admin'],
    ['juri@hommik.example', 'Jüri', 'user'],
  ] as const) {
    const user = await db.user.upsert({
      where: { email },
      create: {
        email,
        displayName,
        passwordHash,
        role,
        emailVerified: true,
      },
      update: { displayName, passwordHash, role, emailVerified: true },
    });
    await persistPreferences(user.id, demoPreferences);
    const holdingId = `demo-holding-${user.id}`;
    await db.holding.upsert({
      where: { id: holdingId },
      create: {
        id: holdingId,
        userId: user.id,
        symbol: 'AAPL',
        quantity: 4,
        buyPrice: 120,
        currency: 'USD',
        boughtAt: '2026-01-05',
      },
      update: {},
    });
    const alertId = `demo-alert-${user.id}`;
    await db.priceAlert.upsert({
      where: { id: alertId },
      create: { id: alertId, userId: user.id, thresholdCentsKwhWithVat: 5 },
      update: {},
    });
    const articles = await db.article.findMany({ take: 3, orderBy: { publishedAt: 'desc' } });
    for (const article of articles)
      await db.savedArticle.upsert({
        where: { userId_articleId: { userId: user.id, articleId: article.id } },
        create: { userId: user.id, articleId: article.id },
        update: {},
      });
  }
  const now = DateTime.now().setZone(ZONE);
  for (let offset = 29; offset >= 0; offset--) {
    const start = now.startOf('day').minus({ days: offset }),
      end = start.plus({ days: 1 });
    const slots = Array.from({ length: (end.toMillis() - start.toMillis()) / 900000 }, (_, i) => {
      const from = start.plus({ minutes: 15 * i }).toJSDate();
      return {
        area: 'ee',
        from,
        to: new Date(from.getTime() + 900000),
        priceEurMwh: Math.round((35 + offset * 0.7 + 25 * Math.sin((i - 20) / 13)) * 100) / 100,
      };
    });
    await db.$transaction(
      slots.map((slot) =>
        db.electricityPrice.upsert({
          where: { area_from: { area: 'ee', from: slot.from } },
          create: slot,
          update: { priceEurMwh: slot.priceEurMwh, to: slot.to },
        }),
      ),
    );
  }
  if (config.DEMO_MODE) await (await import('./demo-world.js')).seedFrontendDemo();
  if (config.DEMO_MODE) await loadDemoImageFixtures();
}
