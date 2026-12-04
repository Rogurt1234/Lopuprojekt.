import { config } from '../../config.js';
import { assertFeatureRule } from '../flags/index.js';
import type { FeatureSubject } from '../../api/feature-types.js';
export const coverageOrigin = () => (config.MOCK_MODE ? 'fixture' : 'real');
export const coverageNotice = {
  et: 'Ajad pärinevad RSS-ist ja esimesest salvestatud vaatlusest, mitte tõendatud esmakajastusest. Piirkond kirjeldab väljaande teadaolevat asukohariiki; hinnanguid ei anta.',
  en: 'Times come from RSS and the first stored observation, not verified first-ever reporting. Regions describe the outlet’s recorded home country; no ratings are assigned.',
  ru: 'Время взято из RSS и первого сохранённого наблюдения, а не доказывает первенство публикации. Регион определяется по указанной стране издания; оценки не выставляются.',
};
export async function assertCoverage(subject?: FeatureSubject) {
  await assertFeatureRule('data.news', subject);
  await assertFeatureRule('data.coverage', subject);
}
