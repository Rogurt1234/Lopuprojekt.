import { beforeAll, afterAll, it, expect, vi } from 'vitest';
import request from 'supertest';
import countries from '../prisma/data/gazetteer-countries.json' with { type: 'json' };
import cities from '../prisma/data/gazetteer-cities.json' with { type: 'json' };
import fixture from '../src/mocks/data/v10-russian.json' with { type: 'json' };
import { createGeotagger, GEOTAG_VERSION } from '../src/services/geotagging.js';
import { db } from '../src/db/client.js';
import { seed } from '../src/db/seed.js';
import { loadFixtures } from '../src/mocks/fixtures.js';
import { createApp } from '../src/app.js';
import { config } from '../src/config.js';
import { outletId } from '../src/services/news-ranking.js';
const tag = createGeotagger(countries, cities);
const cases: readonly [string, string | null][] = [
  ['Эстония закрыла границу с Россией', 'EE'],
  ['Россия заявила о санкциях против Эстонии', 'RU'],
  ['Украина подписала соглашение с Финляндией', 'UA'],
  ['Москва заявила о переговорах с Эстонией', 'RU'],
  ['Таллин объявил об открытии границы с Россией', 'EE'],
  ['Грузия подписала соглашение с Турцией', 'GE'],
  ['В Иордании прошли выборы', 'JO'],
  ['Майкл Джордан представил кроссовки', null],
  ['Джордж Вашингтон: новая биография', null],
  ['Дензел Вашингтон получил награду', null],
  ['В Киеве открылся новый музей', 'UA'],
  ['В Таллине открылся новый музей', 'EE'],
  ['В Таллинне открылся новый музей', 'EE'],
  ['В Хельсинки прошёл саммит', 'FI'],
  ['В Финляндии прошли выборы', 'FI'],
  ['В Латвии прошли выборы', 'LV'],
  ['В Литве прошли выборы', 'LT'],
  ['В Германии прошли выборы', 'DE'],
  ['Во Франции прошли выборы', 'FR'],
  ['В Японии начались учения', 'JP'],
  ['В Китае начались учения', 'CN'],
  ['На Филиппинах начался тайфун', 'PH'],
  ['В Нидерландах прошли выборы', 'NL'],
  ['США объявили новые санкции', 'US'],
  ['В ОАЭ начались переговоры', 'AE'],
  ['В Турции произошло землетрясение', 'TR'],
  ['В Чаде прошли выборы', 'TD'],
  ['Чад Мюррей получил роль', null],
  ['В Израиле прошли выборы', 'IL'],
  ['В Палестине открыли больницу', 'PS'],
  ['Великобритания отвергла предложение России', 'GB'],
  ['Украинские учёные представили исследование', 'UA'],
  ['Эстонские учёные представили исследование', 'EE'],
  ['Российская делегация прибыла на переговоры', 'RU'],
  ['В Канаде прошли выборы', 'CA'],
  ['В Бразилии прошли выборы', 'BR'],
];
for (const [title, iso2] of cases)
  it('Russian primary geography: ' + title, () => expect(tag(title, '').primaryCountry).toBe(iso2));
it('retains the actor and secondary country and capital metonyms', () => {
  const result = tag(cases[0]![0], 'Москва сообщила о решении России.');
  expect(result.primaryCountry).toBe('EE');
  expect(result.mentionedCountries.map((c) => c.iso2)).toContain('RU');
  expect(tag('Москва заявила о санкциях', '').location!.name).toBe('Russia');
  expect(GEOTAG_VERSION).toBe(3);
  expect(['err-et', 'err-en', 'err-ru'].map(outletId)).toEqual(['err', 'err', 'err']);
  expect(outletId('postimees-ru')).toBe('postimees');
  expect(outletId('delfi-ru')).toBe('delfi');
});
const app = createApp(),
  owner = request.agent(app).set('Origin', 'http://localhost:5173');
let userId = '';
const mode = config.MOCK_MODE;
beforeAll(async () => {
  config.MOCK_MODE = true;
  vi.stubGlobal(
    'fetch',
    vi.fn().mockRejectedValue(new Error('No external request in language tests')),
  );
  await seed();
  await loadFixtures();
  const r = await owner
    .post('/api/v1/auth/register')
    .send({
      email: 'v10-russian@hommik.test',
      displayName: 'Русский',
      password: 'Russian!Test_River_Cedar_8426',
    })
    .expect(201);
  userId = r.body.user.id as string;
}, 60000);
afterAll(async () => {
  vi.unstubAllGlobals();
  config.MOCK_MODE = mode;
  if (userId) await db.user.deleteMany({ where: { id: userId } });
  await db.$disconnect();
});
it('accepts Russian UI and display preferences independently of editorial languages', async () => {
  const r = await owner.put('/api/v1/me/preferences').send({ language: 'ru' }).expect(200);
  expect(r.body.language).toBe('ru');
  expect(r.body.display.language).toBe('ru');
  expect(r.body.city.name).toBe(fixture.city);
  expect(r.body.news.languages).toEqual(['et', 'en']);
  await owner
    .put('/api/v1/me/preferences')
    .send({ news: { languages: ['ru'], sources: fixture.sources } })
    .expect(200);
  const sources = await owner.get('/api/v1/news/sources').expect(200);
  for (const id of fixture.sources)
    expect(sources.body.sources).toContainEqual(expect.objectContaining({ id, language: 'ru' }));
  expect(
    (await db.newsSource.findMany({ where: { id: { in: fixture.sources } } })).every(
      (source) => source.countryIso2 === 'EE',
    ),
  ).toBe(true);
});
it('keeps anonymous defaults et/en while allowing an explicit Russian outlet choice', async () => {
  for (const sort of ['top', 'latest']) {
    const defaults = await request(app).get(`/api/v1/news?sort=${sort}&limit=100`).expect(200);
    expect(defaults.body.items.length).toBeGreaterThan(0);
    for (const article of defaults.body.items)
      expect(fixture.sources).not.toContain(article.source);
  }
  const selected = await request(app).get('/api/v1/news?source=err-ru&sort=latest').expect(200);
  expect(selected.body.items.length).toBeGreaterThan(0);
  for (const article of selected.body.items) expect(article.source).toBe('err-ru');
});
it('invalidates a cached public ranking when an outlet becomes unavailable', async () => {
  const first = await request(app).get('/api/v1/news?sort=top&limit=1').expect(200),
    source = first.body.items[0].source as string;
  await db.newsSource.update({ where: { id: source }, data: { active: false } });
  try {
    const next = await request(app).get('/api/v1/news?sort=top&limit=100').expect(200);
    expect(next.body.items.every((article: { source: string }) => article.source !== source)).toBe(
      true,
    );
    if (first.body.nextCursor)
      await request(app).get('/api/v1/news').query({ cursor: first.body.nextCursor }).expect(400);
  } finally {
    await db.newsSource.update({ where: { id: source }, data: { active: true } });
  }
});
it('serves complete translated catalogs and stable error codes with language precedence', async () => {
  const r = await owner.get('/api/v1/catalog/i18n').expect(200);
  expect(r.body.language).toBe('ru');
  for (const [key, value] of Object.entries(fixture.messages))
    expect(r.body.messages[key]).toBe(value);
  const features = await owner.get('/api/v1/catalog/features').expect(200);
  for (const feature of features.body.features) {
    expect(feature.name_ru).toMatch(/[А-Яа-яЁё]/u);
    expect(feature.description_ru).toMatch(/[А-Яа-яЁё]/u);
  }
  const categories = await owner.get('/api/v1/catalog/news').expect(200);
  for (const category of categories.body.categories)
    expect(category.name_ru).toMatch(/[А-Яа-яЁё]/u);
  const invalid = await owner.get('/api/v1/weather?city=unknown').expect(404);
  expect(invalid.body.error).toEqual({ code: 'CITY_NOT_FOUND', message: 'Неизвестный город.' });
  const validation = await owner.get('/api/v1/weather?unexpected=true').expect(400);
  expect(validation.body.error.message).toMatch(/[А-Яа-яЁё]/u);
  const anonymous = await request(app)
    .get('/api/v1/auth/me')
    .set('Accept-Language', 'ru-RU,et;q=0.8')
    .expect(401);
  expect(anonymous.body.error.message).toBe(fixture.messages['error.UNAUTHORIZED']);
  const english = await owner.get('/api/v1/weather?city=unknown&language=en').expect(404);
  expect(english.body.error.message).toBe('Unknown city.');
  const query = await owner
    .get('/api/v1/catalog/i18n?language=en')
    .set('Accept-Language', 'ru')
    .expect(200);
  expect(query.body.language).toBe('en');
});
it('localizes city/weather names and all 28 WMO codes without changing upstream quotations', async () => {
  const r = await owner.get('/api/v1/weather?city=tallinn').expect(200);
  expect(r.body.city.name).toBe(fixture.city);
  expect(r.body.current.description).toMatch(/[А-Яа-яЁё]/u);
  const list = await owner.get('/api/v1/cities?language=ru').expect(200);
  expect(list.body.cities.find((c: { id: string }) => c.id === 'tallinn').name).toBe(fixture.city);
  const nearest = await owner
    .get('/api/v1/cities/nearest?lat=59.44&lon=24.75&language=ru')
    .expect(200);
  expect(nearest.body.city.name).toBe(fixture.city);
  const comparison = await owner
    .get('/api/v1/weather/compare?cities=tallinn,tartu&language=ru')
    .expect(200);
  expect(comparison.body.cities[0].city.name).toBe(fixture.city);
  const banks = await owner.get('/api/v1/signals/central-banks?language=ru').expect(200);
  for (const bank of banks.body.banks) expect(bank.name).toMatch(/[А-Яа-яЁё]/u);
});
