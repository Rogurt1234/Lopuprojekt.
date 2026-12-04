import { config } from '../../config.js';
import type { FeatureSubject } from '../../api/feature-types.js';
import { evaluateFeature, assertFeatureRule } from '../flags/index.js';
export const narrationOrigin = () => (config.MOCK_MODE ? 'fixture' : 'real');
export const narrationKey = (id: string) => 'narration:v21:' + narrationOrigin() + ':' + id;
export const queueKey = (id: string) => 'narration-queue:v21:' + narrationOrigin() + ':' + id;
export const narrationNotice = {
  et: 'Sünteeskõne. Algtekst ja allikaviited on alles. Hommikukokkuvõtte heli sisaldab ainult avalikke uudispealkirju.',
  en: 'Synthetic speech. Original text and source references are retained. Digest audio contains public news headlines only.',
  ru: 'Синтезированная речь. Исходный текст и ссылки на источники сохранены. Аудиосводка содержит только публичные заголовки новостей.',
};
export async function narrationPolicy(subject?: FeatureSubject) {
  await assertFeatureRule('data.news', subject);
  const [root, provider, browser] = await Promise.all(
    ['data.narration', 'integration.tartunlp-tts', 'narration.browser-fallback'].map((key) =>
      evaluateFeature(key, subject),
    ),
  );
  const enabled = Boolean(root?.decision.available),
    reason = !enabled
      ? root?.decision.reason === 'FLAGS_UNAVAILABLE'
        ? ('FLAGS_UNAVAILABLE' as const)
        : ('FEATURE_DISABLED' as const)
      : !provider?.decision.enabled
        ? provider?.decision.reason === 'FLAGS_UNAVAILABLE'
          ? ('FLAGS_UNAVAILABLE' as const)
          : ('FEATURE_DISABLED' as const)
        : !config.MOCK_MODE && !config.TARTU_TTS_ENABLED
          ? ('NOT_CONFIGURED' as const)
          : !config.MOCK_MODE && !config.TARTU_TTS_USE_APPROVED
            ? ('LICENSE_REQUIRED' as const)
            : !provider.decision.available
              ? ('NOT_CONFIGURED' as const)
              : null;
  return {
    enabled,
    provider: enabled && reason === null,
    reason,
    browser: enabled && Boolean(browser?.decision.available),
  };
}
