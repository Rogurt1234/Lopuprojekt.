export const ADMIN_ERROR_TEXT: Record<string, readonly [string, string, string]> = {
  CLASSIFIER_BUSY: [
    'Liigitusreeglite uuendamine on hõivatud.',
    'Classifier update is busy.',
    'Обновление классификаторов занято.',
  ],
  CLASSIFIER_STATUS_UNAVAILABLE: [
    'Liigitusreeglite andmed pole ajutiselt saadaval.',
    'Classifier metadata is temporarily unavailable.',
    'Данные классификаторов временно недоступны.',
  ],
  STORY_PROJECTION_BUSY: [
    'Uudiste uuendamine on hõivatud. Proovi peagi uuesti.',
    'Story updates are busy. Retry shortly.',
    'Обновление событий занято. Повторите попытку чуть позже.',
  ],
  OFFICIAL_SOURCES_UNAVAILABLE: [
    'Ametlike väljaandjate olek pole ajutiselt saadaval.',
    'Official publisher status is temporarily unavailable.',
    'Статус официальных источников временно недоступен.',
  ],
  SUMMARY_NOT_FOUND: [
    'Uudise lausevalikut ei leitud.',
    'Story sentence selection not found.',
    'Подборка предложений события не найдена.',
  ],
  SUMMARY_UNAVAILABLE: [
    'Uudise lausevalik pole ajutiselt saadaval.',
    'Story sentence selection is temporarily unavailable.',
    'Подборка предложений события временно недоступна.',
  ],
  SUMMARY_CAPACITY_BOUND: [
    'Uudis ületab lausevaliku päringu mahu.',
    'The story exceeds the sentence-selection capacity bound.',
    'Объём события превышает предел подбора предложений.',
  ],
  SUMMARY_SOURCES_CHANGED: [
    'Valitud lausete allikad muutusid. Proovi uuesti.',
    'The selected sentences or their sources changed; retry.',
    'Выбранные предложения или их источники изменились. Повторите запрос.',
  ],
  COVERAGE_NOT_FOUND: [
    'Uudise kajastust ei leitud.',
    'Story coverage not found.',
    'Освещение события не найдено.',
  ],
  COVERAGE_UNAVAILABLE: [
    'Uudise kajastus pole ajutiselt saadaval.',
    'Story coverage is temporarily unavailable.',
    'Освещение события временно недоступно.',
  ],
  COVERAGE_CAPACITY_BOUND: [
    'Uudise kajastus ületab päringu mahu.',
    'The story exceeds the coverage capacity bound.',
    'Объём освещения превышает предел запроса.',
  ],
  COVERAGE_SOURCES_CHANGED: [
    'Uudise allikad muutusid. Proovi uuesti.',
    'Story sources changed; retry.',
    'Источники события изменились. Повторите запрос.',
  ],
  NARRATION_NOT_FOUND: [
    'Kõnefaili või selle allikaid ei leitud.',
    'Narration or its sources were not found.',
    'Озвучка или её источники не найдены.',
  ],
  NARRATION_UNAVAILABLE: [
    'Ettelugemine pole saadaval.',
    'Narration is unavailable.',
    'Озвучка недоступна.',
  ],
  NARRATION_REFRESH_FAILED: [
    'Mõne kõnefaili uuendamine ebaõnnestus.',
    'Some narration assets could not be refreshed.',
    'Не удалось обновить некоторые аудиофайлы.',
  ],
  TRANSLATION_ARTICLE_NOT_FOUND: [
    'Artiklit ei leitud.',
    'Article not found.',
    'Статья не найдена.',
  ],
  RELEASE_NOT_FOUND: [
    'Muudatusteateid ei leitud.',
    'Release notes not found.',
    'Заметки об обновлении не найдены.',
  ],
  RELEASE_CONFLICT: [
    'Selle versiooni muudatusteated on juba avaldatud.',
    'Notes already exist for this version and channel.',
    'Заметки для этой версии и канала уже существуют.',
  ],
  RELEASE_MISMATCH: [
    'Muudatusteated on teise versiooni või kanali jaoks.',
    'These notes belong to another runtime version or channel.',
    'Эти заметки относятся к другой версии или каналу.',
  ],
  EXPERIMENT_NOT_FOUND: ['Katset ei leitud.', 'Experiment not found.', 'Эксперимент не найден.'],
  EXPERIMENT_CONFLICT: [
    'Katse muutus või selle olek kattub teise katsega.',
    'The experiment changed or conflicts with another experiment.',
    'Эксперимент изменился или конфликтует с другим.',
  ],
  EXPOSURE_REQUIRED: [
    'Enne tegevuse loendamist peab katsevariant olema kuvatud.',
    'Display the assigned variant before recording a conversion.',
    'Перед учётом действия нужно показать назначенный вариант.',
  ],
  PUSH_SUBSCRIPTION_LIMIT: [
    'Kontol võib olla kuni kümme tõuketeadete tellimust.',
    'An account supports at most ten push subscriptions.',
    'Для аккаунта доступно не более десяти push-подписок.',
  ],
  EMAIL_LINK_INVALID: [
    'E-kirja link on vigane või aegunud.',
    'This email link is invalid or expired.',
    'Ссылка из письма недействительна или устарела.',
  ],
  EMAIL_BOUNCE_UNAUTHORIZED: [
    'E-kirja veateate allkirja ei saanud kinnitada.',
    'The email bounce signature could not be verified.',
    'Не удалось проверить подпись уведомления о недоставке.',
  ],
  EMAIL_BOUNCES_NOT_CONFIGURED: [
    'E-kirjade veateadete vastuvõtt pole seadistatud.',
    'Email bounce processing is not configured.',
    'Обработка уведомлений о недоставке не настроена.',
  ],
  EMAIL_BOUNCE_CONFLICT: [
    'Veateate tunnust kasutati teise sündmuse jaoks.',
    'The bounce id was used for another event.',
    'Идентификатор уведомления использован для другого события.',
  ],
  ANALYTICS_TIME_INVALID: [
    'Kasutusloenduse sündmus peab olema hiljutine.',
    'Analytics observations must be recent.',
    'Данные использования должны быть недавними.',
  ],
  ANALYTICS_SCENE_INVALID: [
    'Stseen ja funktsioon ei sobi kokku.',
    'The scene and feature do not match.',
    'Сцена и функция не соответствуют друг другу.',
  ],
  ANALYTICS_CAPACITY_BOUND: [
    'Koondloendus ületab vastuse mahu piiri.',
    'The aggregate exceeds the response capacity.',
    'Сводный счётчик превышает допустимый объём ответа.',
  ],
  ANALYTICS_BATCH_CONFLICT: [
    'Saadetise tunnust kasutati teise koondloenduse jaoks.',
    'The batch id was used for different counts.',
    'Идентификатор пакета использован для других итогов.',
  ],
  FEEDBACK_ITEM_NOT_FOUND: [
    'Teatatud kirjet ei leitud.',
    'The reported item was not found.',
    'Запись, указанная в сообщении, не найдена.',
  ],
  FEEDBACK_CONTEXT_INVALID: [
    'Tagasiside allikas või riik on tundmatu.',
    'Feedback source or country is unknown.',
    'Источник или страна в сообщении неизвестны.',
  ],
  FEEDBACK_IDEMPOTENCY_CONFLICT: [
    'Päringu tunnust on juba kasutatud teise teate jaoks.',
    'The request id was used for a different report.',
    'Этот идентификатор запроса уже использован для другого сообщения.',
  ],
  FEEDBACK_LABEL_UNSUPPORTED: [
    'Parandus peab viitama teatatud loo artiklile.',
    'The correction must refer to an article in the reported item.',
    'Исправление должно относиться к статье из указанного события.',
  ],
  DATA_QUALITY_REJECTED: [
    'Allikas tagastas ebausutavad andmed.',
    'The provider returned implausible data.',
    'Источник вернул неправдоподобные данные.',
  ],
  QUALITY_CAPACITY_BOUND: [
    'Andmekvaliteedi päring ületas mahu piiri.',
    'The quality query exceeded its capacity bound.',
    'Запрос качества данных превысил допустимый объём.',
  ],
  QUALITY_ALERT_NOT_FOUND: [
    'Andmekvaliteedi hoiatust ei leitud.',
    'Quality alert not found.',
    'Оповещение о качестве данных не найдено.',
  ],
  HOME_FEATURE_DISABLED: [
    'Targa kodu käsk peatati funktsiooni seade tõttu.',
    'The smart-home command was blocked by a feature setting.',
    'Команда умного дома заблокирована настройкой функции.',
  ],
  FEATURE_DISABLED: [
    'See funktsioon on praegu välja lülitatud.',
    'This feature is currently disabled.',
    'Эта функция сейчас отключена.',
  ],
  FEATURE_FLAGS_UNAVAILABLE: [
    'Funktsioonide seaded pole ajutiselt saadaval.',
    'Feature settings are temporarily unavailable.',
    'Настройки функций временно недоступны.',
  ],
  FLAG_CONTEXT_MISMATCH: [
    'Seade ei kuulu valitud kontole.',
    'The display does not belong to the selected account.',
    'Экран не принадлежит выбранной учётной записи.',
  ],
  FLAG_CONTEXT_FORBIDDEN: [
    'Organisatsiooni kontekst pole lubatud.',
    'This organisation context is not permitted.',
    'Этот контекст организации недоступен.',
  ],
  ACCOUNT_DISABLED: [
    'Konto on peatatud.',
    'This account is disabled.',
    'Учетная запись отключена.',
  ],
  SELF_DISABLE_FORBIDDEN: [
    'Enda administraatorikontot ei saa peatada.',
    'You cannot disable your own administrator account.',
    'Нельзя отключить собственную учетную запись администратора.',
  ],
  LAST_ADMIN_REQUIRED: [
    'Vähemalt üks kinnitatud administraator peab jääma aktiivseks.',
    'Keep at least one enabled, verified administrator.',
    'Должен остаться хотя бы один активный администратор с подтвержденной почтой.',
  ],
  EXPIRY_OUT_OF_RANGE: [
    'Aegumisaeg peab jääma lubatud ajavahemikku.',
    'Expiry must be within the permitted period.',
    'Срок действия должен находиться в разрешенном диапазоне.',
  ],
  UNKNOWN_FEATURE_FLAG: [
    'Tundmatu funktsioonilüliti.',
    'Unknown feature flag.',
    'Неизвестный переключатель функции.',
  ],
  FEATURE_FLAG_NOT_FOUND: [
    'Funktsioonilülitit ei leitud.',
    'Feature flag not found.',
    'Переключатель функции не найден.',
  ],
  FEATURE_FLAG_CONFLICT: [
    'Selle sihtrühma ja keskkonna reegel on juba olemas.',
    'A rule already exists for this scope and environment.',
    'Правило для этой области и среды уже существует.',
  ],
  FLAG_TARGET_NOT_FOUND: [
    'Lüliti sihtkontot või seadet ei leitud.',
    'The flag target account or device was not found.',
    'Целевая учетная запись или устройство не найдены.',
  ],
  ORG_SCOPE_UNAVAILABLE: [
    'Organisatsiooni kontekst pole veel saadaval.',
    'Organisation context is not available yet.',
    'Контекст организации пока недоступен.',
  ],
  JOB_MANUAL_FORBIDDEN: [
    'Seda tööd ei saa käsitsi käivitada.',
    'This job cannot be run manually.',
    'Эту задачу нельзя запускать вручную.',
  ],
  BROADCAST_NOT_FOUND: ['Teadet ei leitud.', 'Broadcast not found.', 'Объявление не найдено.'],
  BROADCAST_TARGET_INVALID: [
    'Vali olemasolevad seotud ekraanid.',
    'Select existing paired displays.',
    'Выберите существующие привязанные экраны.',
  ],
  STORY_NOT_FOUND: ['Uudislugu ei leitud.', 'Story not found.', 'Новостной сюжет не найден.'],
  FEEDBACK_NOT_FOUND: ['Tagasisidet ei leitud.', 'Feedback not found.', 'Отзыв не найден.'],
  DIAGNOSTIC_CONSENT_REQUIRED: [
    'Logide jagamiseks on vaja seadme omaniku nõusolekut.',
    'The device owner must consent before sharing logs.',
    'Для передачи журналов требуется согласие владельца устройства.',
  ],
  DIAGNOSTIC_CONSENT_EXPIRED: [
    'Logide jagamise nõusolek on aegunud või tühistatud.',
    'Log-sharing consent expired or was revoked.',
    'Согласие на передачу журналов истекло или отозвано.',
  ],
  CONSENT_ALREADY_ACTIVE: [
    'Selle seadme jaoks on kehtiv nõusolek juba olemas.',
    'This device already has active consent.',
    'Для этого устройства уже есть действующее согласие.',
  ],
  DIAGNOSTIC_CONSENT_USED: [
    'Seda nõusolekut on juba kasutatud.',
    'This consent has already been used.',
    'Это согласие уже использовано.',
  ],
  AGENT_UPDATE_REQUIRED: [
    'Logide jagamiseks uuenda seadme tarkvara.',
    'Update the device software to share logs.',
    'Для передачи журналов обновите программное обеспечение устройства.',
  ],
  DEVICE_OFFLINE: [
    'Seade pole praegu võrgus.',
    'The device is currently offline.',
    'Устройство сейчас не в сети.',
  ],
  LOG_REQUEST_NOT_FOUND: [
    'Logipäringut ei leitud.',
    'Log request not found.',
    'Запрос журналов не найден.',
  ],
  LOG_RESULT_CONFLICT: [
    'Selle päringu tulemus on juba salvestatud.',
    'A different result was already stored for this request.',
    'Для этого запроса уже сохранен другой результат.',
  ],
  LOG_REQUEST_EXPIRED: [
    'Logipäringu tähtaeg on möödunud.',
    'The log request has expired.',
    'Срок запроса журналов истёк.',
  ],
};
