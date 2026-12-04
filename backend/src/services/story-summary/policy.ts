import { config } from '../../config.js';
import type { FeatureSubject } from '../../api/feature-types.js';
import { assertFeatureRule } from '../flags/index.js';
export const summaryOrigin = () => (config.MOCK_MODE ? 'fixture' : 'real');
export const summaryNotice = {
  et: 'Valik koosneb muutmata RSS-lausetest. Allikad võivad eksida; eri keelte kordusi ei pruugi leksikaalne meetod tuvastada. Loe seotud originaale.',
  en: 'This selection contains unchanged RSS sentences. Sources can be mistaken; lexical selection may miss repetition across languages. Read the linked originals.',
  ru: 'Подборка состоит из неизменённых предложений RSS. Источники могут ошибаться; лексический метод может не выявить повторы на разных языках. Читайте оригиналы по ссылкам.',
};
export async function assertSummaries(subject?: FeatureSubject) {
  await assertFeatureRule('data.news', subject);
  await assertFeatureRule('data.summaries', subject);
}
