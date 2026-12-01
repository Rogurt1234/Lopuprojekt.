import { DateTime } from 'luxon';
import { db } from '../../db/client.js';
import { logger } from '../../logger.js';
import { collectForecastData } from './collection.js';

export async function collectCurrentForecastInputs() {
  const today = DateTime.utc().startOf('day');
  const prices = await collectForecastData({
    from: today.minus({ days: 1 }).toJSDate(),
    to: today.plus({ days: 2 }).toJSDate(),
    kinds: ['prices'],
    force: true,
  });
  if (prices.failures.length) logger.warn('Forecast uses retained prices after collection failure');
  const run = DateTime.utc().minus({ hours: 8 }).startOf('day');
  const id = `weather-runs:${run.toISO()}:${run.plus({ days: 1 }).toISO()}:v1`;
  if (!(await db.forecastCheckpoint.findUnique({ where: { id } })))
    await collectForecastData({
      from: run.toJSDate(),
      to: run.plus({ days: 1 }).toJSDate(),
      kinds: ['weather-runs'],
    });
}
