import type { z } from 'zod';
import { classifierReason, classifierDecision } from '../../api/classifier-types.js';
const t = (et: string, en: string, ru: string) => ({ et, en, ru });
export const classifierNotice = t(
  'Täpsus põhineb ainult administraatori kontrollitud tagasisidel, mitte kõigil uudistel. Sama loo näited hoitakse koos; uusim veerand loorühmadest jääb hindamiseks. Asukohamudel valib ainult tekstis juba leitud riikide vahel.',
  'Accuracy covers administrator-reviewed feedback, not all news. Examples from one story stay together; the newest quarter of story groups is held out. The location model only chooses among countries already detected in the text.',
  'Точность рассчитана только по проверенным администратором отзывам, а не по всем новостям. Примеры одного сюжета остаются вместе; новейшая четверть групп используется для проверки. Модель места выбирает только среди уже найденных в тексте стран.',
);
export const classifierReasonTexts: Record<
  z.infer<typeof classifierReason>,
  ReturnType<typeof t>
> = {
  INSUFFICIENT_LABELS: t(
    'Kontrollitud näiteid on liiga vähe.',
    'Too few reviewed examples.',
    'Недостаточно проверенных примеров.',
  ),
  INSUFFICIENT_CONTROLS: t(
    'Õige algtulemusega kontrollnäiteid on liiga vähe.',
    'Too few correctly classified baseline controls.',
    'Недостаточно контрольных примеров с верным исходным результатом.',
  ),
  NO_VALID_MODEL: t(
    'Kehtivat õpitud mudelit pole.',
    'No valid learned model.',
    'Нет действующей обученной модели.',
  ),
  NOT_TRAINED: t(
    'Mudelit pole veel treenitud.',
    'The model has not been trained.',
    'Модель ещё не обучена.',
  ),
  LABELS_CHANGED: t(
    'Alusmärgendid või artikli nähtavus on muutunud; kasutatakse algreegleid.',
    'Labels or article visibility changed; static rules are used.',
    'Метки или видимость статьи изменились; используются исходные правила.',
  ),
  BASELINE_CHANGED: t(
    'Alusreeglid on muutunud; vaja on uut hindamist.',
    'Baseline rules changed; a new evaluation is required.',
    'Исходные правила изменились; нужна новая проверка.',
  ),
  FEATURE_DISABLED: t(
    'Õppimine on välja lülitatud.',
    'Learning is disabled.',
    'Обучение отключено.',
  ),
  FLAGS_UNAVAILABLE: t(
    'Funktsioonilippude olek pole kättesaadav.',
    'Feature flag status is unavailable.',
    'Состояние флагов функций недоступно.',
  ),
  DATA_UNAVAILABLE: t(
    'Hindamisandmed pole kättesaadavad.',
    'Evaluation data is unavailable.',
    'Данные проверки недоступны.',
  ),
};
export const classifierDecisionTexts: Record<
  z.infer<typeof classifierDecision>,
  ReturnType<typeof t>
> = {
  INSUFFICIENT_LABELS: classifierReasonTexts.INSUFFICIENT_LABELS,
  INSUFFICIENT_CONTROLS: classifierReasonTexts.INSUFFICIENT_CONTROLS,
  NO_RULES: t(
    'Piisava toega kontekstireegleid ei leitud.',
    'No context rules with enough support were found.',
    'Контекстные правила с достаточной поддержкой не найдены.',
  ),
  NO_IMPROVEMENT: t(
    'Paranemine ei ületa kasutuselevõtu lävendit.',
    'Improvement does not meet the activation threshold.',
    'Улучшение не достигает порога активации.',
  ),
  REGRESSION: t(
    'Mõni varem õige kontrolltulemus halvenes.',
    'A previously correct control prediction regressed.',
    'Ранее верный контрольный прогноз ухудшился.',
  ),
  WOULD_ACTIVATE: t(
    'Kontroll läbitud; hindamine ei lülita mudelit sisse.',
    'Checks passed; evaluation does not activate the model.',
    'Проверка пройдена; оценка не активирует модель.',
  ),
  ACTIVATED: t(
    'Kontrollitud mudel võeti kasutusele.',
    'The validated model was activated.',
    'Проверенная модель активирована.',
  ),
  UNCHANGED: t(
    'Sama mudel on juba kasutusel.',
    'The same model is already active.',
    'Та же модель уже активна.',
  ),
  LABELS_CHANGED: classifierReasonTexts.LABELS_CHANGED,
};
