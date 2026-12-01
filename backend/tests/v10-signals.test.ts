import { it, expect } from 'vitest';
import { parsePolymarket, parseManifold } from '../src/services/signals/predictions.js';
import { nextMeeting } from '../src/services/signals/central-banks.js';
import fixture from '../src/mocks/data/v10-signals.json' with { type: 'json' };

it('keeps valid informational markets when adjacent rows contain malformed JSON or fields', () => {
  const rows = parsePolymarket(fixture.polymarket);
  expect(rows.map((row) => row.id)).toEqual(fixture.expectedIds);
  expect(rows[0]).toMatchObject({ probability: 0.6, change7d: 0.05, provider: 'polymarket' });
  expect(rows[0]).not.toHaveProperty('url');
  expect(
    parsePolymarket([
      ...fixture.polymarket,
      { ...fixture.polymarket[1], id: 'bad-change', oneWeekPriceChange: 20 },
    ]),
  ).toHaveLength(1);
});
it('rejects malformed, resolved and non-binary alternative markets independently', () => {
  const base = {
    id: 'a',
    question: 'Will Ukraine reach a ceasefire?',
    probability: 0.6,
    outcomeType: 'BINARY',
    lastUpdatedTime: 1796126400000,
  };
  expect(
    parseManifold([
      null,
      {},
      base,
      { ...base, id: 'resolved', isResolved: true },
      { ...base, id: 'multiple', outcomeType: 'MULTIPLE_CHOICE' },
      { ...base, id: 'bad-change', probChanges: { week: 2 } },
      { ...base, id: 'bad-time', lastUpdatedTime: 1e20 },
    ]).map((row) => row.id),
  ).toEqual(['a']);
});
it('does not invent a future meeting from obsolete calendars or a non-policy meeting', () => {
  expect(
    nextMeeting(
      '<dt>17/12/2026</dt><dd>non-monetary policy meeting</dd>',
      'ecb',
      new Date('2026-12-01'),
    ),
  ).toBeNull();
  expect(nextMeeting('Next due: 17 December 2025', 'boe', new Date('2026-12-01'))).toBeNull();
  expect(nextMeeting('Unpublished', 'fed', new Date('2026-12-01'))).toBeNull();
});
