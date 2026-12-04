import { db } from '../../db/client.js';
import { jobRunSchema } from '../../api/v8-operations.js';
import { metadata } from './common.js';
import { AppError } from '../../lib/errors.js';
import { config } from '../../config.js';

const definitions = [
  [
    'classifier-evaluation',
    'Liigitusreeglite hindamine',
    'Classifier evaluation',
    'Проверка классификаторов',
    'manual',
    true,
  ],
  [
    'classifier-training',
    'Liigitusreeglite õppimine',
    'Classifier training',
    'Обучение классификаторов',
    '0 4 * * 1',
    true,
  ],
  [
    'narration',
    'Kõnefailide loomine',
    'Narration synthesis',
    'Создание озвучки',
    '* * * * *',
    true,
  ],
  [
    'narration-cleanup',
    'Kõnefailide korrastus',
    'Narration cache cleanup',
    'Очистка кэша озвучки',
    '*/15 * * * *',
    true,
  ],
  [
    'push-delivery',
    'Tõuketeadete saatmine',
    'Web Push delivery',
    'Доставка push-уведомлений',
    '* * * * *',
    false,
  ],
  [
    'push-cleanup',
    'Tõuketeadete korrastus',
    'Web Push cleanup',
    'Очистка push-уведомлений',
    '17 * * * *',
    true,
  ],
  [
    'email-retention',
    'E-kirjade metaandmete säilitamine',
    'Email metadata retention',
    'Срок хранения метаданных писем',
    '*/15 * * * *',
    true,
  ],
  [
    'analytics-retention',
    'Koondloenduste säilitamine',
    'Aggregate analytics retention',
    'Срок хранения сводных счётчиков',
    '*/15 * * * *',
    true,
  ],
  [
    'data-quality',
    'Andmekvaliteedi kontroll',
    'Source quality check',
    'Проверка качества данных',
    '*/15 * * * *',
    true,
  ],
  ['news', 'Uudiste kogumine', 'News ingestion', 'Сбор новостей', '*/10 * * * *', true],
  [
    'news-recluster',
    'Lugude rühmitamine',
    'Story clustering',
    'Группировка новостей',
    '0 2 * * *',
    true,
  ],
  [
    'electricity',
    'Elektrihinnad',
    'Electricity prices',
    'Цены на электричество',
    '5 * * * *',
    true,
  ],
  [
    'tomorrow',
    'Homse elektri hinnad',
    'Tomorrow’s electricity prices',
    'Цены на электричество на завтра',
    '*/10 14-16 * * *',
    true,
  ],
  ['currency', 'Valuutakursid', 'Exchange rates', 'Курсы валют', '0 */6 * * *', true],
  ['markets', 'Turuhinnad', 'Market quotes', 'Биржевые котировки', '*/5 * * * *', true],
  ['cleanup', 'Andmete säilitamine', 'Data retention', 'Сроки хранения данных', '15 3 * * *', true],
  [
    'market-retention',
    'Turuandmete säilitamine',
    'Market data retention',
    'Хранение биржевых данных',
    '*/5 * * * *',
    true,
  ],
  [
    'national-transit',
    'Ühistranspordi andmed',
    'National transit data',
    'Данные общественного транспорта',
    '20 */6 * * *',
    true,
  ],
  [
    'alert-rules',
    'Hoiatuste kontroll',
    'Alert evaluation',
    'Проверка оповещений',
    '*/5 * * * *',
    false,
  ],
  [
    'notification-email',
    'Teavituste saatmine',
    'Notification delivery',
    'Отправка уведомлений',
    '* * * * *',
    false,
  ],
  ['digests', 'Päevakokkuvõtted', 'Daily digests', 'Ежедневные сводки', '* * * * *', false],
  [
    'chokepoints',
    'Laevateede vaatlused',
    'Chokepoint observations',
    'Наблюдения за морскими проходами',
    '0 * * * *',
    true,
  ],
  [
    'global-flights',
    'Lennuliikluse andmed',
    'Flight observations',
    'Наблюдения за полётами',
    '* * * * *',
    true,
  ],
  [
    'map-layers',
    'Kaardikihtide uuendamine',
    'Map layer ingestion',
    'Обновление слоёв карты',
    '* * * * *',
    true,
  ],
  [
    'map-alerts',
    'Elektrivõrgu vaatlused',
    'Grid observations',
    'Наблюдения за энергосистемой',
    '*/5 * * * *',
    true,
  ],
  [
    'map-retention',
    'Kaardiandmete säilitamine',
    'Map data retention',
    'Хранение данных карты',
    '* * * * *',
    true,
  ],
  [
    'home-actions',
    'Koduseadmete käsud',
    'Home device actions',
    'Команды домашним устройствам',
    '*/5 * * * * *',
    false,
  ],
  [
    'home-refresh',
    'Koduseadmete andmed',
    'Home device refresh',
    'Обновление домашних устройств',
    '*/30 * * * * *',
    false,
  ],
  [
    'automation-plans',
    'Automaatika plaanid',
    'Automation planning',
    'Планирование автоматизации',
    '* * * * *',
    false,
  ],
  [
    'home-retention',
    'Koduandmete säilitamine',
    'Home data retention',
    'Хранение домашних данных',
    '25 3 * * *',
    true,
  ],
  [
    'calendars',
    'Kalendrite uuendamine',
    'Calendar refresh',
    'Обновление календарей',
    '*/5 * * * *',
    false,
  ],
  [
    'household-reminders',
    'Pere meeldetuletused',
    'Household reminders',
    'Семейные напоминания',
    '* * * * *',
    false,
  ],
  [
    'household-invites',
    'Pere kutsed',
    'Household invitations',
    'Приглашения в семью',
    '* * * * *',
    false,
  ],
  [
    'household-retention',
    'Pereandmete säilitamine',
    'Household data retention',
    'Хранение семейных данных',
    '35 3 * * *',
    true,
  ],
  [
    'forecast-collection',
    'Prognoosi lähteandmed',
    'Forecast data collection',
    'Сбор данных для прогноза',
    '0 9 * * *',
    true,
  ],
  [
    'forecast-changes',
    'Prognoosi muutuste teavitused',
    'Forecast change notifications',
    'Уведомления об изменениях прогноза',
    '*/5 * * * *',
    false,
  ],
  [
    'forecast-retention',
    'Prognoosiandmete säilitamine',
    'Forecast data retention',
    'Хранение данных прогноза',
    '45 3 * * *',
    true,
  ],
  [
    'forecast-refresh',
    'Hinnaprognoos',
    'Price forecast refresh',
    'Обновление прогноза цен',
    '5 * * * *',
    true,
  ],
  [
    'forecast-train',
    'Prognoosimudeli treenimine',
    'Forecast model training',
    'Обучение модели прогноза',
    '0 3 * * 0',
    false,
  ],
] as const;
export function manualJobAllowed(name: string) {
  return definitions.some((entry) => entry[0] === name && entry[5]);
}
export async function jobCatalog() {
  const latest = await db.jobRun.groupBy({ by: ['name'], _max: { startedAt: true } });
  const rows = latest.length
    ? await db.jobRun.findMany({
        where: { OR: latest.map((row) => ({ name: row.name, startedAt: row._max.startedAt! })) },
        orderBy: { id: 'desc' },
      })
    : [];
  return {
    jobs: definitions.map(([name, et, en, ru, schedule, manualAllowed]) => {
      const row = rows.find((item) => item.name === name);
      return {
        name,
        title: { et, en, ru },
        schedule,
        timeZone:
          name === 'tomorrow'
            ? 'Europe/Berlin'
            : name.startsWith('forecast-') ||
                [
                  'chokepoints',
                  'global-flights',
                  'map-layers',
                  'map-alerts',
                  'map-retention',
                  'home-actions',
                  'home-refresh',
                  'automation-plans',
                  'home-retention',
                  'calendars',
                  'household-reminders',
                  'household-invites',
                ].includes(name)
              ? 'UTC'
              : 'Europe/Tallinn',
        manualAllowed,
        lastRun: row
          ? jobRunSchema.parse({
              ...row,
              startedAt: row.startedAt.toISOString(),
              finishedAt: row.finishedAt?.toISOString() ?? null,
            })
          : null,
      };
    }),
    ...metadata(),
  };
}
export async function executeManualJob(name: string) {
  if (!manualJobAllowed(name))
    throw new AppError(403, 'JOB_MANUAL_FORBIDDEN', 'This job cannot be run manually.');
  switch (name) {
    case 'classifier-evaluation':
      return (await import('../classifiers/train.js')).updateClassifiers('evaluate');
    case 'classifier-training':
      return (await import('../classifiers/train.js')).updateClassifiers('train');
    case 'narration':
      return (await import('../narration/service.js')).processPendingNarration();
    case 'narration-cleanup':
      return (await import('../narration/service.js')).cleanupNarration();
    case 'push-delivery':
      return (await import('../push/queue.js')).deliverQueuedPush();
    case 'push-cleanup':
      return (await import('../push/cleanup.js')).cleanupPush();
    case 'email-retention':
      return (await import('../email/retention.js')).emailRetention();
    case 'analytics-retention':
      return (await import('../analytics/retention.js')).analyticsRetention();
    case 'data-quality':
      return (await import('../quality/report.js')).checkDataQuality();
    case 'news':
      return (await import('../../jobs/index.js')).ingestNewsJob();
    case 'news-recluster': {
      await (await import('../stories.js')).clusterStories();
      await (await import('../events.js')).synchronizeEvents({ backfill: true, emit: true });
      await (await import('../news.js')).precomputeNewsRankings();
      return (await import('../device-feed-updates.js')).invalidateDeviceFeeds('news');
    }
    case 'currency': {
      const result = await (await import('../currency.js')).getCurrency();
      if (result.stale) throw new AppError(503, 'UPSTREAM_UNAVAILABLE', 'Currency refresh failed.');
      return;
    }
    case 'electricity':
    case 'tomorrow': {
      const { getElectricity } = await import('../electricity.js');
      const results =
        name === 'tomorrow'
          ? [await getElectricity('tomorrow')]
          : [await getElectricity('today'), await getElectricity('tomorrow')];
      if (results.some((result) => result.stale))
        throw new AppError(503, 'UPSTREAM_UNAVAILABLE', 'Electricity refresh failed.');
      return;
    }
    case 'markets': {
      const result = await (await import('../../jobs/index.js')).refreshWatchlists();
      if (result.stale) throw new AppError(503, 'UPSTREAM_UNAVAILABLE', 'Market refresh failed.');
      return;
    }
    case 'cleanup':
      return (await import('../../jobs/index.js')).cleanup();
    case 'market-retention':
      return (await import('../market-policy.js')).purgeLicensedMarketData();
    case 'national-transit':
      return (await import('../daily/national-transit.js')).refreshNationalTransit();
    case 'chokepoints':
      return (await import('../maps/chokepoints.js')).observeChokepoints();
    case 'global-flights': {
      const layers = await import('../maps/layers.js');
      await layers.refreshLayer('flights');
      if (!(await layers.listLayers()).layers.find((layer) => layer.id === 'flights')?.available)
        throw new AppError(503, 'UPSTREAM_UNAVAILABLE', 'Flight source is unavailable.');
      return;
    }
    case 'map-layers':
      return (await import('../../jobs/maps.js')).ingestMapLayers();
    case 'map-alerts': {
      const source = await import('../maps/baltic.js');
      const rows = await Promise.all([source.grid(), source.interconnectors()]);
      if (rows.some((row) => row.stale))
        throw new AppError(503, 'UPSTREAM_UNAVAILABLE', 'Grid refresh failed.');
      return;
    }
    case 'map-retention':
      return (await import('../../jobs/maps.js')).cleanupMaps();
    case 'home-retention':
      return (await import('../../jobs/home.js')).homeRetention();
    case 'household-retention':
      return (await import('../../jobs/households.js')).householdRetention();
    case 'forecast-collection':
      if (!config.FORECAST_ENABLED)
        throw new AppError(503, 'FORECAST_SERVICE_UNAVAILABLE', 'Forecast collection is disabled.');
      return (await import('../../jobs/forecast.js')).dailyForecastCollection();
    case 'forecast-retention':
      return (await import('../../jobs/forecast.js')).forecastRetention();
    case 'forecast-refresh':
      return (await import('../forecast/refresh.js')).refreshForecastSnapshot();
  }
}
