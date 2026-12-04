import { db } from '../db/client.js';
import { config } from '../config.js';
import fixture from './data/v20-translations.json' with { type: 'json' };
import { translationCache } from '../api/translation-types.js';
import { translationKey, translationPolicy } from '../services/translations/policy.js';
export async function loadTranslationFixtures() {
  if (!config.MOCK_MODE || config.NODE_ENV === 'production')
    throw new Error('Translation fixtures require explicit non-production mock mode.');
  const sourceId = 'fixture-translation-source';
  await db.newsSource.upsert({
    where: { id: sourceId },
    create: {
      id: sourceId,
      name: 'Translation development fixture',
      feedUrl: 'https://example.invalid/fixture-translation.xml',
      language: 'en',
      active: false,
    },
    update: {},
  });
  const value = {
    sourceId,
    guid: fixture.single.articleId,
    title: fixture.single.original.title,
    summary: fixture.single.original.summary,
    url: 'https://example.invalid/fixture-translation',
    origin: 'fixture',
    publishedAt: new Date(),
    fetchedAt: new Date(),
  };
  const row = await db.article.upsert({
    where: { id: fixture.single.articleId },
    create: { id: fixture.single.articleId, ...value },
    update: value,
    include: { source: true },
  });
  const policy = await translationPolicy();
  for (const sample of [fixture.single, fixture.russian]) {
    const now = new Date(),
      payload = translationCache.parse({ ...sample.translation, generatedAt: now.toISOString() }),
      key = translationKey(row, sample.targetLanguage, policy),
      data = {
        payload,
        origin: 'fixture',
        fetchedAt: now,
        expiresAt: new Date(+now + 30 * 86400000),
      };
    await db.apiCache.upsert({ where: { key }, create: { key, ...data }, update: data });
  }
}
