import { config } from '../../config.js';
import { evaluateFeature } from '../flags/index.js';
import type { OfficialSourceReason } from '../../api/official-source-types.js';
export const officialOrigin = () => (config.MOCK_MODE ? 'fixture' : 'real');
export const officialFeedDecision = async () =>
  (await evaluateFeature('integration.official-feeds', {})).decision;
export async function officialIngestionBlock(): Promise<OfficialSourceReason | null> {
  const decisions = await Promise.all(
    ['data.news', 'integration.official-feeds'].map((key) => evaluateFeature(key, {})),
  );
  if (decisions.some((row) => row.decision.reason === 'FLAGS_UNAVAILABLE'))
    return 'FEATURE_FLAGS_UNAVAILABLE';
  return decisions.some((row) => !row.decision.available) ? 'FEATURE_DISABLED' : null;
}
export const officialReasonText: Record<
  OfficialSourceReason,
  { et: string; en: string; ru: string }
> = {
  RSS_NOT_VERIFIED: {
    et: 'Selle asutuse toimivat RSS-voogu ei ole kinnitatud.',
    en: 'A working RSS feed for this authority has not been verified.',
    ru: 'Рабочая RSS-лента этого учреждения не подтверждена.',
  },
  FEATURE_DISABLED: {
    et: 'Selle voo värskendamine on peatatud.',
    en: 'Fetching this feed is paused.',
    ru: 'Обновление этой ленты приостановлено.',
  },
  FEATURE_FLAGS_UNAVAILABLE: {
    et: 'Voogude seadistusi ei saa praegu kontrollida.',
    en: 'Feed policy cannot currently be checked.',
    ru: 'Сейчас невозможно проверить настройки лент.',
  },
  NOT_CONFIGURED: {
    et: 'Selle voo seadistus pole valmis.',
    en: 'This feed is not configured.',
    ru: 'Эта лента не настроена.',
  },
  SOURCE_DISABLED: {
    et: 'See uudistevoog on välja lülitatud.',
    en: 'This news feed is inactive.',
    ru: 'Эта новостная лента отключена.',
  },
  UPSTREAM_UNAVAILABLE: {
    et: 'Viimane päring allikasse ebaõnnestus.',
    en: 'The latest source fetch failed.',
    ru: 'Последний запрос к источнику завершился ошибкой.',
  },
};
