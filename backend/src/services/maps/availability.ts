import type { sourceHealth } from './sources.js';
import type { z } from 'zod';
import type { layerUnavailableReasonSchema } from '../../api/v4-types.js';
type State = Pick<
  Awaited<ReturnType<typeof sourceHealth>>[number],
  'id' | 'configured' | 'available' | 'lastAttemptAt' | 'lastError'
>;
type Reason = z.infer<typeof layerUnavailableReasonSchema>;
const messages: Record<Reason['code'], [string, string, string]> = {
  KEY_NOT_CONFIGURED: [
    'Selle andmeallika API võti on seadistamata.',
    'An API key has not been configured for this source.',
    'Для этого источника не настроен ключ API.',
  ],
  LICENSE_REQUIRED: [
    'Andmeallika kasutamiseks vajalik luba on kinnitamata.',
    'Operational use permission has not been confirmed.',
    'Разрешение на использование источника в приложении не подтверждено.',
  ],
  NOT_FETCHED: [
    'Selle allika andmeid pole veel laaditud.',
    'This source has not been fetched yet.',
    'Данные из этого источника ещё не загружены.',
  ],
  UPSTREAM_FAILED: [
    'Värskeid andmeid ei saadud; võimalusel kuvatakse varasemad pärisandmed.',
    'Fresh source data is unavailable; previously collected real data may still be shown.',
    'Свежие данные недоступны; могут отображаться ранее полученные данные.',
  ],
  SOURCE_NOT_SELECTED: [
    'See andmeallikas pole valitud.',
    'This source is not selected.',
    'Этот источник не выбран.',
  ],
};
export function unavailableLayerReasons(states: readonly State[]): Reason[] {
  return states
    .filter((state) => !state.available)
    .map((state) => {
      const code: Reason['code'] = !state.configured
        ? state.lastError === 'LICENSE_REQUIRED'
          ? 'LICENSE_REQUIRED'
          : state.lastError === 'SOURCE_NOT_SELECTED'
            ? 'SOURCE_NOT_SELECTED'
            : 'KEY_NOT_CONFIGURED'
        : state.lastAttemptAt
          ? 'UPSTREAM_FAILED'
          : 'NOT_FETCHED';
      const [message_et, message_en, message_ru] = messages[code];
      return { sourceId: state.id, code, message_et, message_en, message_ru };
    });
}
