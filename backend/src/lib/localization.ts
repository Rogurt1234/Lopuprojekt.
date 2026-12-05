import type { Request, Response } from 'express';
import { z } from 'zod';
import { CATEGORY_LABELS } from './news-categories.js';
import errorCodes from './error-codes.json' with { type: 'json' };
import { ADMIN_ERROR_TEXT } from './admin-localization.js';
import extraInput from './ui-extra.json' with { type: 'json' };
import httpErrors from '../api/conventions/errors.json' with { type: 'json' };
import { UI_LOCALES, requestUiLocale, type UiLocale } from './ui-locale.js';
import { wantsCanonical } from '../api/conventions/negotiation.js';
import { dataLabelMessages } from './ui-data.js';
import { capabilityUiMessages } from './capability-text.js';
import inputSpecification from '../api/conventions/inputs.json' with { type: 'json' };
import { interfaceCopyMessages } from './interface-copy.js';
export const languageSchema = z.enum(['et', 'en', 'ru']);
export type Language = z.infer<typeof languageSchema>;
type Text = readonly [string, string, string];
export const FEATURE_RUSSIAN = [
  ['Новости', 'Важные события из выбранных источников'],
  ['Погода', 'Местная погода и прогноз'],
  ['Электричество', 'Итоговая цена и самое дешёвое время'],
  ['Рынки', 'Выбранные ценные бумаги'],
  ['Валюты', 'Справочные курсы евро'],
  ['Карта мира', 'События на карте'],
  ['Балтийское море', 'Энергия и соединения'],
  ['Сигналы', 'Экономические показатели'],
  ['Транспорт', 'Отправления с выбранных остановок'],
  ['Утренний обзор', 'Обзор в начале дня'],
] as const;
export const MARKET_PRESET_RUSSIAN: Record<string, string> = {
  tallinn: 'Таллиннская биржа',
  baltic: 'Балтийские биржи',
  'us-tech': 'Технологии США',
  'eu-large': 'Крупные компании Европы',
  indices: 'Индексы',
  crypto: 'Криптоактивы',
  commodities: 'Сырьевые товары',
};
export const MAP_PRESET_RUSSIAN: Record<string, string> = {
  baltic: 'Балтийское море',
  europe: 'Европа',
  'middle-east': 'Ближний Восток',
  'east-asia': 'Восточная Азия',
  americas: 'Америка',
  world: 'Мир',
};
export const CITY_RUSSIAN: Record<string, string> = {
  tallinn: 'Таллин',
  tartu: 'Тарту',
  parnu: 'Пярну',
  narva: 'Нарва',
  kuressaare: 'Курессааре',
  viljandi: 'Вильянди',
  rakvere: 'Раквере',
  haapsalu: 'Хаапсалу',
  voru: 'Выру',
  johvi: 'Йыхви',
  paide: 'Пайде',
  valga: 'Валга',
  kardla: 'Кярдла',
  rapla: 'Рапла',
  polva: 'Пылва',
};
export function localizedCity<T extends { id: string; name: string }>(
  city: T,
  language: Language,
): T {
  return language === 'ru' ? { ...city, name: CITY_RUSSIAN[city.id] ?? city.name } : city;
}
const statuses: Record<number, Text> = {
  400: [
    'Kontrolli päringu andmeid.',
    'Check the request parameters.',
    'Проверьте параметры запроса.',
  ],
  401: ['Palun logi sisse.', 'Please sign in.', 'Войдите в аккаунт.'],
  403: [
    'Selleks toiminguks puudub õigus.',
    'This action is not permitted.',
    'У вас нет разрешения на это действие.',
  ],
  404: [
    'Andmeid ei leitud.',
    'The requested record was not found.',
    'Запрошенные данные не найдены.',
  ],
  409: [
    'Andmed on muutunud; laadi need uuesti.',
    'The data changed; reload it.',
    'Данные изменились. Обновите их.',
  ],
  413: [
    'Päringu sisu on liiga suur.',
    'The request body is too large.',
    'Слишком большой объём запроса.',
  ],
  429: [
    'Liiga palju päringuid. Proovi hiljem uuesti.',
    'Too many requests. Try again later.',
    'Слишком много запросов. Повторите попытку позже.',
  ],
  503: [
    'Andmeallikas pole praegu saadaval.',
    'The data provider is currently unavailable.',
    'Источник данных временно недоступен.',
  ],
  500: [
    'Tekkis ootamatu viga.',
    'An unexpected error occurred.',
    'Произошла непредвиденная ошибка.',
  ],
};
const specific: Record<string, Text> = {
  ...ADMIN_ERROR_TEXT,
  UNAUTHORIZED: statuses[401]!,
  FORBIDDEN: statuses[403]!,
  VALIDATION_ERROR: statuses[400]!,
  RATE_LIMITED: statuses[429]!,
  UPSTREAM_UNAVAILABLE: statuses[503]!,
  INTERNAL_ERROR: statuses[500]!,
  INVALID_CREDENTIALS: [
    'E-post või parool on vale.',
    'Incorrect email or password.',
    'Неверный адрес электронной почты или пароль.',
  ],
  EMAIL_EXISTS: [
    'Selle e-postiga konto on juba olemas.',
    'An account with this email already exists.',
    'Аккаунт с этим адресом электронной почты уже существует.',
  ],
  EMAIL_NOT_VERIFIED: [
    'Kinnita esmalt oma e-post.',
    'Verify your email first.',
    'Сначала подтвердите адрес электронной почты.',
  ],
  CITY_NOT_FOUND: ['Tundmatu linn.', 'Unknown city.', 'Неизвестный город.'],
  STOP_NOT_FOUND: ['Tundmatu peatus.', 'Unknown stop.', 'Неизвестная остановка.'],
  INVALID_JSON: [
    'Päringu sisu peab olema korrektne JSON.',
    'Request body must be valid JSON.',
    'Тело запроса должно содержать корректный JSON.',
  ],
  INVALID_SOURCE: [
    'Vali aktiivne uudisteallikas.',
    'Choose an active news source.',
    'Выберите действующий источник новостей.',
  ],
  FEED_CHANGED: [
    'Esitusloend muutus. Laadi uuesti.',
    'The playlist changed. Reload it.',
    'Список показа изменился. Обновите его.',
  ],
  PRIVATE_CONTEXT_CHANGED: [
    'Jagatud sisu õigused muutusid. Laadi uuesti.',
    'Shared-content permissions changed. Reload it.',
    'Права доступа к общим данным изменились. Обновите их.',
  ],
  DEVICE_UNPAIRED: [
    'Seo ekraan esmalt oma kontoga.',
    'Pair the display with your account first.',
    'Сначала привяжите экран к своему аккаунту.',
  ],
  ENCRYPTION_NOT_CONFIGURED: [
    'Ühenduste krüptimine pole seadistatud.',
    'Integration encryption is not configured.',
    'Шифрование интеграций не настроено.',
  ],
  MARKET_PROVIDER_DISABLED: [
    'See turuandmete pakkuja pole lubatud.',
    'This market-data provider is disabled.',
    'Этот поставщик рыночных данных отключён.',
  ],
  MARKET_DISPLAY_LICENSE_REQUIRED: [
    'Turuandmete kuvamiseks puudub litsents.',
    'A market-data display licence is required.',
    'Для показа рыночных данных требуется лицензия.',
  ],
  NEWS_CURSOR_EXPIRED: [
    'Uudiste loend muutus. Värskenda esimest lehte.',
    'The news list changed. Refresh its first page.',
    'Список новостей изменился. Обновите первую страницу.',
  ],
};
const owned: Record<string, Text> = {
  'status.online': ['Võrgus', 'Online', 'В сети'],
  'status.offline': ['Võrguühendus puudub', 'Offline', 'Нет связи'],
  'status.stale': ['Vananenud andmed', 'Stale data', 'Устаревшие данные'],
  'status.unavailable': ['Pole saadaval', 'Unavailable', 'Недоступно'],
  'status.loading': ['Laadimine', 'Loading', 'Загрузка'],
  'weather.unknown': ['Teadmata', 'Unknown', 'Неизвестно'],
  'price.official': ['Avaldatud hind', 'Official price', 'Опубликованная цена'],
  'price.forecast': ['Prognoos', 'Forecast', 'Прогноз'],
  'price.final': ['Lõpphind', 'Final price', 'Итоговая цена'],
  'price.uncertain': ['Prognoos on ebakindel', 'The forecast is uncertain', 'Прогноз неточен'],
  'price.day': ['Päev', 'Day', 'День'],
  'price.night': ['Öö', 'Night', 'Ночь'],
  'energy.energy': ['Energia', 'Energy', 'Энергия'],
  'energy.sellerMargin': ['Müüja marginaal', 'Seller margin', 'Наценка продавца'],
  'energy.network': ['Võrgutasu', 'Network fee', 'Сетевая плата'],
  'energy.renewable': [
    'Taastuvenergia tasu',
    'Renewable energy fee',
    'Плата за возобновляемую энергию',
  ],
  'energy.supplySecurity': [
    'Varustuskindluse tasu',
    'Security of supply fee',
    'Плата за надёжность снабжения',
  ],
  'energy.balancing': [
    'Tasakaalustamisvõimsuse tasu',
    'Balancing capacity fee',
    'Плата за балансирующую мощность',
  ],
  'energy.excise': ['Elektriaktsiis', 'Electricity excise', 'Акциз на электроэнергию'],
  'energy.vat': ['Käibemaks', 'VAT', 'НДС'],
  'energy.monthly': ['Kuutasu', 'Monthly fee', 'Ежемесячная плата'],
  'automation.AUTO': ['Automaatne', 'Automatic', 'Автоматически'],
  'automation.ON': ['Sees', 'On', 'Включено'],
  'automation.OFF': ['Väljas', 'Off', 'Выключено'],
  'automation.tentative': ['Esialgne plaan', 'Tentative plan', 'Предварительный план'],
  'automation.manual': ['Käsitsi juhtimine', 'Manual override', 'Ручное управление'],
  'transport.static': ['Sõiduplaan', 'Timetable', 'Расписание'],
  'transport.realtime': ['Reaalajas', 'Realtime', 'В реальном времени'],
  'transport.departures': ['Väljumised', 'Departures', 'Отправления'],
  'transport.arrivals': ['Saabumised', 'Arrivals', 'Прибытия'],
  'transport.capacityUnavailable': [
    'Kohtade saadavus teadmata',
    'Capacity unavailable',
    'Наличие мест неизвестно',
  ],
  'connector.normal': ['Tavapärane', 'Normal', 'В норме'],
  'connector.reduced': ['Piiratud', 'Reduced', 'Ограничено'],
  'connector.outage': ['Katkestus', 'Outage', 'Отключение'],
  'alert.severity': ['Tõsidus', 'Severity', 'Серьёзность'],
  'alert.electricity': [
    'Elektrihinna teavitus',
    'Electricity price alert',
    'Уведомление о цене электричества',
  ],
  'alert.aurora': ['Virmaliste Kp-teavitus', 'Aurora Kp alert', 'Уведомление об индексе Kp'],
  'notification.read': ['Loetud', 'Read', 'Прочитано'],
  'notification.unread': ['Lugemata', 'Unread', 'Не прочитано'],
  'calendar.agenda': ['Päevakava', 'Agenda', 'Расписание дня'],
  'calendar.allDay': ['Kogu päev', 'All day', 'Весь день'],
  'data.noSample': ['Näidis puudub', 'Sample unavailable', 'Пример недоступен'],
};
const index = (language: Language) => (language === 'et' ? 0 : language === 'en' ? 1 : 2);
export function message(key: string, language: Language) {
  return (
    owned[key]?.[index(language)] ??
    specific[key.replace(/^error\./, '')]?.[index(language)] ??
    statuses[500]![index(language)]
  );
}
export function errorText(code: string, status: number, original: string, language: Language) {
  return (
    specific[code]?.[index(language)] ??
    (language === 'en' ? original : (statuses[status] ?? statuses[500])![index(language)])
  );
}
export function requestLanguage(req: Request, res?: Response): Language {
  const query = languageSchema.safeParse(req.query.language);
  if (query.success) return query.data;
  const account = languageSchema.safeParse(res?.locals.language);
  if (account.success) return account.data;
  const header = req.headers['accept-language']
    ?.slice(0, 200)
    .split(',')
    .map((part) => part.trim().split(';')[0]?.split('-')[0])
    .find((part) => languageSchema.safeParse(part).success);
  return languageSchema.safeParse(header).data ?? 'et';
}
export function localizationCatalog(language: Language) {
  const messages: Record<string, string> = Object.fromEntries(
    Object.entries(owned).map(([key, value]) => [key, value[index(language)]]),
  );
  for (const [code, status] of Object.entries(errorCodes))
    messages['error.' + code] =
      specific[code]?.[index(language)] ?? (statuses[status] ?? statuses[500])![index(language)];
  for (const [code, value] of Object.entries(CATEGORY_LABELS))
    messages['category.' + code] = value[index(language)];
  return { language, messages, updatedAt: new Date().toISOString(), stale: false as const };
}
const triple = z.tuple([z.string().min(1), z.string().min(1), z.string().min(1)]);
const extra = z
  .object({
    locales: z.tuple([z.literal('lv'), z.literal('lt'), z.literal('fi')]),
    statuses: z.record(z.string(), triple),
    configure: triple,
    messages: z.record(z.string(), triple),
    special: z.record(
      z.string(),
      z
        .object(Object.fromEntries(UI_LOCALES.map((locale) => [locale, z.string().min(1)])))
        .strict(),
    ),
  })
  .strict()
  .parse(extraInput);
const interfaceCatalogues = new Map<UiLocale, Record<string, string>>();
export function uiCatalogueMessages(locale: UiLocale): Record<string, string> {
  const cached = interfaceCatalogues.get(locale);
  if (cached) return { ...cached };
  const primary = languageSchema.safeParse(locale),
    index = extra.locales.findIndex((value) => value === locale);
  const messages: Record<string, string> = primary.success
    ? { ...localizationCatalog(primary.data).messages }
    : Object.fromEntries(
        Object.entries(extra.messages).map(([key, values]) => [key, values[index]!]),
      );
  if (!primary.success)
    for (const [code, info] of Object.entries(httpErrors.errors))
      messages['error.' + code] =
        info.recovery === 'configure'
          ? extra.configure[index]!
          : (extra.statuses[String(info.httpStatuses[0])] ?? extra.statuses['500'])![index]!;
  for (const [key, values] of Object.entries(extra.special)) messages[key] = values[locale]!;
  Object.assign(messages, dataLabelMessages(locale));
  Object.assign(messages, capabilityUiMessages(locale));
  messages['error.' + inputSpecification.error.code] = inputSpecification.error.messages[locale];
  for (const [key, text] of Object.entries(interfaceCopyMessages(locale))) {
    if (Object.hasOwn(messages, key)) throw new Error('Duplicate interface message key: ' + key);
    messages[key] = text;
  }
  interfaceCatalogues.set(locale, messages);
  return { ...messages };
}
export function assertUiCatalogues() {
  const keys = Object.keys(uiCatalogueMessages('et')).sort();
  for (const locale of UI_LOCALES) {
    const messages = uiCatalogueMessages(locale);
    if (
      JSON.stringify(Object.keys(messages).sort()) !== JSON.stringify(keys) ||
      Object.values(messages).some((value) => typeof value !== 'string' || !value.trim())
    )
      throw new Error('Missing interface translations: ' + locale);
  }
  return { locales: UI_LOCALES.length, keys: keys.length };
}
export function uiErrorText(code: string, original: string, locale: UiLocale) {
  for (const values of Object.values(extra.special))
    if (Object.values(values).includes(original)) return values[locale]!;
  const messages = uiCatalogueMessages(locale);
  return messages['error.' + code] ?? messages['error.INTERNAL_ERROR']!;
}
export function localizeErrorBody(body: unknown, req: Request, res: Response): unknown {
  if (res.statusCode < 400 || !body || typeof body !== 'object' || !('error' in body)) return body;
  const error = body.error;
  if (
    !error ||
    typeof error !== 'object' ||
    !('code' in error) ||
    !('message' in error) ||
    typeof error.code !== 'string' ||
    typeof error.message !== 'string'
  )
    return body;
  return {
    ...body,
    error: {
      ...error,
      message: wantsCanonical(req)
        ? uiErrorText(error.code, error.message, requestUiLocale(req, res))
        : errorText(error.code, res.statusCode, error.message, requestLanguage(req, res)),
    },
  };
}
