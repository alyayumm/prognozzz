const CONFIG = {
  passwordProperty: 'WEEKLY_REPORT_PASSWORD',
  roistatApiKeyProperty: 'ROISTAT_API_KEY',
  roistatProjectProperty: 'ROISTAT_PROJECT_ID',
  roistatDefaultProjectId: '301351',
  amoCrmAccessTokenProperty: 'AMOCRM_ACCESS_TOKEN',
  amoCrmApiDomainProperty: 'AMOCRM_API_DOMAIN',
  amoCrmIntegrationIdProperty: 'AMOCRM_INTEGRATION_ID',
  amoCrmSecretKeyProperty: 'AMOCRM_SECRET_KEY',
  amoCrmDefaultApiDomain: 'https://api-b.amocrm.ru',
  mainSpreadsheetId: '1aVrYGhV3j1ZTB9KCPnETXTLRafekprmrBbLPolIwZ-s',
  roistatDirectSpreadsheetId: '1A5xnKf5bdaiJzLT35xIFmEnSpvPSrS3nZ5eeVFIizdc',
  roistatDirectMonthlySheet: 'помесячно',
  salesManagerSourcesSpreadsheetId: '1uoF2iipy3128Wuy8MTjZvrivGw2Em7zAxpxZDr_M3Ns',
  receivablesSpreadsheetId: '1ptVO-e34DEMKxwriTFFg1hzZLjFhwuWvBqq8Gn5WemI',
  receivablesPsSheet: 'Выгрузка PS',
  yandexMetrikaCounterIdProperty: 'YANDEX_METRIKA_COUNTER_ID',
  yandexMetrikaTokenProperty: 'YANDEX_METRIKA_TOKEN',
  yandexMetrikaGoalIdProperty: 'YANDEX_METRIKA_GOAL_ID',
  yandexMetrikaAttributionProperty: 'YANDEX_METRIKA_ATTRIBUTION',
  sheets: {
    daily: 'Data_Daily',
    months: 'Month_Config',
    plans: 'Month_Plans',
    weekly: 'Weekly_Summary',
    events: 'Event_Map',
    coefficients: 'Forecast_Coefficients',
    brandPerformance: 'Brand_Performance_Weekly',
    brandBranches: 'Brand_Branches_Weekly',
    brandAliases: 'Brand_Aliases',
    roistatSyncLog: 'Roistat_Sync_Log',
    roistatFields: 'Roistat_Fields',
    metrikaDaily: 'Yandex_Metrika_Daily',
    amoCrmRawLeads: 'AmoCRM_Raw_Leads',
    amoCrmSyncLog: 'AmoCRM_Sync_Log',
    salesManualDeals: 'Sales_Manual_Deals',
  },
};

function getWeeklyReportSpreadsheet_() {
  return SpreadsheetApp.openById(CONFIG.mainSpreadsheetId);
}

const SALES_DEPARTMENT_CONFIG = {
  dynamicsSpreadsheetId: '1ptVO-e34DEMKxwriTFFg1hzZLjFhwuWvBqq8Gn5WemI',
  planSpreadsheetId: '1AabnCG2SckbpbrOAhh2J45eLXEqNEvbma1UNMTFetr4',
  monthKey: '2026-09',
  monthLabel: 'Сентябрь 2026',
  monthYear: 2026,
  monthIndex: 8,
  rop: 'Дакоро',
  dynamicsSheet: 'Динамика',
  dailySheet: 'Динамика по дням',
  psSheet: 'Выгрузка PS',
  planSheet: 'Лист1',
  managers: [
    'Руднев Денис',
    'Драбо Максим',
    'Борисова Алена',
    'Шевелев Иван',
    'Садовников Алексей',
    'Сергеева Софья',
    'Смирнов Никита',
    'Антиповский Евгений',
    'Алавердян Армен',
    'Ищечкин Артем',
  ],
  dynamicsRowLabels: [
    'Менеджеры',
    'Обращения всего',
    'Обращения целевые',
    'Заявки с сайта',
    'Звонки',
    'Симакин и квизы',
    '',
    'Доля целевых от всего',
    'План обращения',
    'Факт обращения',
    'Прогноз обращения',
    'План договоры',
    'Факт Договоры',
    'Прогноз Шт',
    'Отставание',
    'Факт, %',
    'Прогноз, %',
    'A+B',
    'План конверсия',
    'Факт коверсия',
    'Заявки',
    'Доля договоров от заявок',
    'Доля заявок от целевых',
    'Договоры в мес.',
    'Доля договоров в мес. от договоров',
    'Факт конверсия из всего',
    'План обращения  целевые МСК',
    'Факт обращения всего МСК',
    'Факт обращения целевые МСК',
    'План обращения целевые СПБ',
    'Факт обращения всего СПБ',
    'Факт обращения целевые СПБ',
    'План договоры МСК',
    'Факт договоры МСК',
    'План  договоры СПБ',
    'Факт  договоры СПБ',
    'План Конверсия МСК',
  ],
  dynamicsRanges: [
    { range: 'D2:D38', names: ['Руднев Денис'] },
    { range: 'G2:H38', names: ['Смирнов Никита', 'Сергеева Софья'] },
    { range: 'N2:N38', names: ['Драбо Максим'] },
    { range: 'S2:S38', names: ['Садовников Алексей'] },
    { range: 'V2:V38', names: ['Борисова Алена'] },
    { range: 'X2:X38', names: ['Антиповский Евгений'] },
    { range: 'Z2:Z38', names: ['Шевелев Иван'] },
  ],
};

const SALES_DEPARTMENT_STATIC_PLAN_LABEL = 'Планы Дакоро Сентябрь';

const SALES_DEPARTMENT_STATIC_MANAGER_PLANS = [
  { planTraffic: 11, planQualified: 5, planDeals: 2, planVip: 0, planDistant: 1 },
  { planTraffic: 279, planQualified: 127, planDeals: 50, planVip: 12, planDistant: 32 },
  { planTraffic: 359, planQualified: 163, planDeals: 64, planVip: 16, planDistant: 42 },
  { planTraffic: 359, planQualified: 163, planDeals: 64, planVip: 16, planDistant: 42 },
  { planTraffic: 158, planQualified: 73, planDeals: 27, planVip: 7, planDistant: 17 },
  { planTraffic: 158, planQualified: 73, planDeals: 27, planVip: 7, planDistant: 17 },
  { planTraffic: 121, planQualified: 56, planDeals: 18, planVip: 5, planDistant: 12 },
  { planTraffic: 121, planQualified: 56, planDeals: 18, planVip: 5, planDistant: 12 },
];

const SALES_DEPARTMENT_STATIC_PS_METRICS = {
  'Руднев Денис': { vipDeals: 1, distantDeals: 0, paidDeals: 1, orderCount: 2, revenue: 118490, abDeals: 0 },
  'Драбо Максим': { vipDeals: 0, distantDeals: 0, paidDeals: 0, orderCount: 0, revenue: 0, abDeals: 0 },
  'Борисова Алена': { vipDeals: 4, distantDeals: 0, paidDeals: 2, orderCount: 11, revenue: 642980, abDeals: 2 },
  'Шевелев Иван': { vipDeals: 2, distantDeals: 0, paidDeals: 3, orderCount: 4, revenue: 224500, abDeals: 0 },
  'Садовников Алексей': { vipDeals: 2, distantDeals: 0, paidDeals: 2, orderCount: 11, revenue: 491490, abDeals: 4 },
  'Сергеева Софья': { vipDeals: 0, distantDeals: 0, paidDeals: 0, orderCount: 3, revenue: 184000, abDeals: 0 },
  'Смирнов Никита': { vipDeals: 1, distantDeals: 0, paidDeals: 0, orderCount: 2, revenue: 122500, abDeals: 0 },
  'Антиповский Евгений': { vipDeals: 3, distantDeals: 0, paidDeals: 5, orderCount: 10, revenue: 455990, abDeals: 0 },
};

const SALES_DEPARTMENT_STATIC_DYNAMICS_TEXT = {
  'D2:D38': '0\n0\n0\n0\n0\n\n#DIV/0!\n159\n0\n0\n62\n2\n9\n60\n3,20%\n14%\n0\n38,00%\n#DIV/0!\n0\n#DIV/0!\n#DIV/0!\n0\n0,00%\n#DIV/0!\n98\n0\n0\n61\n0\n0\n43\n2\n20\n0\n43,50%',
  'G2:H38': '38\t25\n21\t15\n11\t6\n17\t16\n2\t3\n\t\n55,26%\t60,00%\n54\t71\n21\t15\n90\t64\n18\t26\n4\t3\n17\t13\n14\t23\n22,71%\t11,40%\n97%\t49%\n0\t0\n31,50%\t36,00%\n19,05%\t20,00%\n6\t10\n66,67%\t30,00%\n28,57%\t66,67%\n4\t3\n100,00%\t100,00%\n10,53%\t12,00%\n33\t43\n0\t13\n8\t5\n21\t28\n0\t12\n13\t10\n12\t18\n1\t0\n6\t9\n3\t3\n36,50%\t41,00%',
  'N2:N38': '6\n4\n0\n6\n0\n\n66,67%\n122\n4\n17\n48\n0\n0\n48\n0,00%\n0%\n0\n38,00%\n0,00%\n0\n#DIV/0!\n0,00%\n0\n#DIV/0!\n0,00%\n75\n2\n2\n47\n4\n2\n33\n0\n15\n0\n43,50%',
  'S2:S38': '56\n31\n0\n0\n0\n\n55,36%\n71\n31\n133\n26\n13\n56\n13\n49,41%\n212%\n2\n36,00%\n41,94%\n16\n81,25%\n51,61%\n9\n69,23%\n23,21%\n43\n26\n15\n28\n30\n16\n18\n6\n9\n7\n41,00%',
  'V2:V38': '44\n26\n23\n21\n0\n\n59,09%\n159\n26\n111\n62\n12\n51\n50\n19,21%\n82%\n1\n38,00%\n46,15%\n11\n109,09%\n42,31%\n9\n75,00%\n27,27%\n98\n33\n17\n61\n11\n9\n43\n5\n20\n7\n43,50%',
  'X2:X38': '40\n26\n6\n31\n0\n\n65,00%\n54\n26\n111\n18\n9\n39\n9\n50,51%\n216%\n0\n32,00%\n34,62%\n12\n75,00%\n46,15%\n9\n100,00%\n22,50%\n33\n19\n14\n21\n21\n12\n12\n8\n6\n1\n36,50%',
  'Z2:Z38': '29\n12\n8\n20\n0\n\n41,38%\n159\n12\n51\n62\n4\n17\n58\n6,40%\n27%\n0\n38,00%\n33,33%\n5\n80,00%\n41,67%\n3\n75,00%\n13,79%\n98\n10\n5\n61\n19\n7\n43\n3\n20\n1\n43,50%',
};

const HEADERS = {
  Data_Daily: [
    'id',
    'date',
    'month',
    'week',
    'city',
    'channel',
    'metric',
    'plan',
    'fact',
    'forecast',
    'comment',
    'updatedAt',
    'recommendations',
    'omQualified',
    'trafficSales',
    'paidSales',
    'omLeads',
  ],
  Month_Config: [
    'monthKey',
    'label',
    'year',
    'monthIndex',
    'daysInMonth',
    'status',
    'createdAt',
  ],
  Month_Plans: [
    'monthKey',
    'city',
    'metric',
    'plan',
    'updatedAt',
  ],
  Weekly_Summary: [
    'monthKey',
    'week',
    'startDate',
    'endDate',
    'metric',
    'plan',
    'fact',
    'omQualified',
    'forecast',
    'open',
    'low',
    'close',
    'high',
    'events',
    'updatedAt',
  ],
  Event_Map: [
    'id',
    'startDate',
    'endDate',
    'title',
    'type',
    'group',
    'source',
    'expectedEffect',
    'actualEffect',
    'importance',
    'city',
    'metric',
    'description',
    'updatedAt',
    'leadSource',
  ],
  Forecast_Coefficients: [
    'city',
    'metric',
    'weekday',
    'coefficient',
    'updatedAt',
  ],
  Brand_Performance_Weekly: [
    'id',
    'weekStart',
    'monthKey',
    'city',
    'brand',
    'domain',
    'source',
    'leads',
    'qualified',
    'sales',
    'revenue',
    'budget',
    'roas',
    'roasFact',
    'cpl',
    'cpql',
    'saleCost',
    'avgCheck',
    'updatedAt',
    'actualRevenue',
  ],
  Brand_Branches_Weekly: [
    'id',
    'weekStart',
    'monthKey',
    'city',
    'platform',
    'brand',
    'rawBrand',
    'branches',
    'updatedAt',
  ],
  Brand_Aliases: [
    'raw',
    'brand',
    'updatedAt',
  ],
  Roistat_Sync_Log: [
    'id',
    'kind',
    'fromDate',
    'toDate',
    'status',
    'message',
    'sourceRows',
    'brandRows',
    'skippedRows',
    'updatedAt',
  ],
  Roistat_Fields: [
    'kind',
    'name',
    'title',
    'updatedAt',
  ],
  Yandex_Metrika_Daily: [
    'id',
    'date',
    'monthKey',
    'city',
    'brand',
    'domain',
    'source',
    'trafficSource',
    'utmSource',
    'visits',
    'users',
    'pageviews',
    'bounceRate',
    'avgVisitDuration',
    'goalVisits',
    'goalRate',
    'updatedAt',
    'comment',
  ],
  AmoCRM_Raw_Leads: [
    'id',
    'leadId',
    'createdAt',
    'updatedAt',
    'closedAt',
    'name',
    'price',
    'pipelineId',
    'pipelineName',
    'statusId',
    'statusName',
    'responsibleUserId',
    'responsibleUserName',
    'city',
    'managerName',
    'stageName',
    'typeLabel',
    'leadType',
    'createdDate',
    'closedDate',
    'isQualified',
    'isNotQualifiedYet',
    'isWon',
    'isVip',
    'isDistant',
    'isAB',
    'budget',
    'excludeReason',
    'source',
    'contactIds',
    'customFieldsJson',
    'rawJson',
    'syncedAt',
    'isDoubleAB',
    'category',
    'lossReasonId',
    'lossReasonName',
  ],
  AmoCRM_Sync_Log: [
    'id',
    'kind',
    'fromDate',
    'toDate',
    'status',
    'message',
    'rows',
    'updatedAt',
  ],
  Sales_Manual_Deals: [
    'id',
    'monthKey',
    'date',
    'manager',
    'city',
    'deals',
    'comment',
    'updatedAt',
    'kind',
  ],
};

const FORECAST_CITIES = ['МСК', 'СПБ', 'сообщения'];
const FORECAST_METRICS = ['Лиды', 'Квалы', 'Продажи'];
const FORECAST_WEEKDAYS = [
  { key: 'mon', label: 'ПН', dayIndex: 1, defaultValue: 1.121 },
  { key: 'tue', label: 'ВТ', dayIndex: 2, defaultValue: 1.19 },
  { key: 'wed', label: 'СР', dayIndex: 3, defaultValue: 1.123 },
  { key: 'thu', label: 'ЧТ', dayIndex: 4, defaultValue: 1.063 },
  { key: 'fri', label: 'ПТ', dayIndex: 5, defaultValue: 0.883 },
  { key: 'sat', label: 'СБ', dayIndex: 6, defaultValue: 0.795 },
  { key: 'sun', label: 'ВС', dayIndex: 0, defaultValue: 0.825 },
];

const ROISTAT_METRIC_KEYS = ['leads', 'qualified', 'sales', 'revenue', 'budget'];
const ROISTAT_SOURCE_OTHER = 'Другие';
const ROISTAT_SOURCE_DIRECT = 'Директ';
const ROISTAT_SOURCE_CASHBACK = 'Рек/кешбэк';
const ROISTAT_SOURCE_FALLBACK_DISTRIBUTION = ['SEO', 'Яндекс Карты', '2ГИС', 'Гугл Карты', 'Прямые визиты', 'Zoon'];

function doPost(e) {
  try {
    const request = JSON.parse(e.postData.contents || '{}');
    const action = request.action;
    const payload = request.payload || {};

    if (action === 'verifyPassword') {
      return jsonResponse({ ok: true, data: verifyPassword_(request.password) });
    }

    if (action === 'refreshReportData') {
      publicRefreshObject_(request, ['action', 'password', 'payload']);
      return jsonResponse({ ok: true, data: refreshReportData_(request.payload) });
    }

    const routes = {
      getMonths: getMonths_,
      getMonthData: getMonthData_,
      createMonth: createMonth_,
      upsertDailyValues: upsertDailyValues_,
      getWeeklySummary: getWeeklySummary_,
      upsertEvent: upsertEvent_,
      deleteEvent: deleteEvent_,
      getForecastCoefficients: getForecastCoefficients_,
      updateForecastCoefficients: updateForecastCoefficients_,
      getBrandDashboard: getBrandDashboard_,
      getBrandPerformance: getBrandPerformance_,
      getBrandBranches: getBrandBranches_,
      getBrandAliases: getBrandAliases_,
      getSalesDepartmentDashboard: getSalesDepartmentDashboard_,
      upsertSalesManualDeals: upsertSalesManualDeals_,
      upsertBrandPerformance: upsertBrandPerformance_,
      upsertBrandBranches: upsertBrandBranches_,
      getRoistatSyncStatus: getRoistatSyncStatus_,
      syncRoistatSources: syncRoistatSources_,
      syncRoistatBrands: syncRoistatBrands_,
      getRoistatFields: getRoistatFields_,
      refreshRoistatFields: refreshRoistatFields_,
      setRoistatRecommendedFields: setRoistatRecommendedFields_,
      getAmoCrmStatus: getAmoCrmStatus_,
      testAmoCrmConnection: testAmoCrmConnection_,
      syncAmoCrmLeads: syncAmoCrmLeads_,
      syncAmoCrmMonth: (payload) => syncAmoCrmMonth_(payload),
      syncPsSales: syncMainPsSales_,
      getYandexMetrikaSyncStatus: getYandexMetrikaSyncStatus_,
      getMetrikaBrandSources: getMetrikaBrandSources_,
      syncYandexMetrikaBrandSources: syncYandexMetrikaBrandSources_,
      getWordstatDemand: getWordstatDemand_,
      syncWordstatDemand: syncWordstatDemand_,
      getDemandOutcomes: (payload) => getDemandOutcomes_(payload),
      syncDemandOutcomes: (payload) => syncDemandOutcomes_(payload),
      getLeadConversion: getLeadConversion_,
      syncLeadConversion: syncLeadConversion_,
    };

    if (!Object.prototype.hasOwnProperty.call(routes, action)) {
      throw new Error('Неизвестное действие: ' + action);
    }

    const writeActions = ['createMonth', 'upsertDailyValues', 'upsertEvent', 'deleteEvent', 'updateForecastCoefficients', 'upsertSalesManualDeals', 'upsertBrandPerformance', 'upsertBrandBranches', 'syncRoistatSources', 'syncRoistatBrands', 'refreshRoistatFields', 'setRoistatRecommendedFields', 'testAmoCrmConnection', 'syncAmoCrmLeads', 'syncAmoCrmMonth', 'syncPsSales', 'syncYandexMetrikaBrandSources', 'syncWordstatDemand', 'syncDemandOutcomes', 'syncLeadConversion'];
    if (writeActions.indexOf(action) >= 0 && !verifyPassword_(request.password)) {
      throw new Error('Неверный пароль админки');
    }

    const invoke = () => {
      const independentActions = ['getMonths', 'getSalesDepartmentDashboard', 'getWordstatDemand', 'syncWordstatDemand', 'getDemandOutcomes', 'syncDemandOutcomes', 'getLeadConversion', 'syncLeadConversion', 'syncAmoCrmMonth'];
      if (independentActions.indexOf(action) < 0) ensureServiceSheets_();
      return routes[action](payload);
    };
    const data = writeActions.indexOf(action) >= 0 && reportRefreshNeedsLease_(action, payload)
      ? withReportRefreshLease_(action, payload, invoke) : invoke();
    return jsonResponse({ ok: true, data: data });
  } catch (error) {
    return jsonResponse({ ok: false, error: error.message || String(error) });
  }
}

function setupWeeklyReportService() {
  ensureServiceSheets_();
}

function setWeeklyReportPassword(password) {
  PropertiesService.getScriptProperties().setProperty(CONFIG.passwordProperty, password);
}

function authorizeRoistatOnce() {
  refreshRoistatFields_();
}

function setRoistatRecommendedFieldsOnce() {
  return setRoistatRecommendedFields_();
}

function setYandexMetrikaCredentials(counterId, token, goalId) {
  const properties = PropertiesService.getScriptProperties();
  properties.setProperty(CONFIG.yandexMetrikaCounterIdProperty, String(counterId || '').trim());
  properties.setProperty(CONFIG.yandexMetrikaTokenProperty, String(token || '').trim());
  if (goalId !== undefined && goalId !== null && String(goalId).trim()) {
    properties.setProperty(CONFIG.yandexMetrikaGoalIdProperty, String(goalId).trim());
  }
  return getYandexMetrikaSyncStatus_();
}

function setYandexMetrikaCredentialsOnce() {
  return setYandexMetrikaCredentials('COUNTER_ID', 'OAUTH_TOKEN', '');
}

function setAmoCrmCredentials(accessToken, apiDomain, integrationId, secretKey) {
  const properties = PropertiesService.getScriptProperties();
  const normalizedToken = String(accessToken || '').trim();
  if (!normalizedToken || normalizedToken === 'LONG_LIVED_TOKEN') {
    throw new Error('Передайте долгосрочный токен amoCRM первым аргументом.');
  }
  properties.setProperty(CONFIG.amoCrmAccessTokenProperty, normalizedToken);
  properties.setProperty(CONFIG.amoCrmApiDomainProperty, normalizeAmoCrmApiDomain_(apiDomain || CONFIG.amoCrmDefaultApiDomain));
  if (integrationId !== undefined && integrationId !== null && String(integrationId).trim()) {
    properties.setProperty(CONFIG.amoCrmIntegrationIdProperty, String(integrationId).trim());
  }
  if (secretKey !== undefined && secretKey !== null && String(secretKey).trim()) {
    properties.setProperty(CONFIG.amoCrmSecretKeyProperty, String(secretKey).trim());
  }
  return getAmoCrmStatus_();
}

function setAmoCrmCredentialsOnce() {
  return setAmoCrmCredentials('LONG_LIVED_TOKEN', 'https://api-b.amocrm.ru', 'INTEGRATION_ID', 'SECRET_KEY');
}

function setRoistatRecommendedFields_() {
  PropertiesService.getScriptProperties().setProperties({
    ROISTAT_METRIC_QUALIFIED: 'custom_18',
    ROISTAT_METRIC_SALES: 'payment_sales',
    ROISTAT_METRIC_REVENUE: 'payment_revenue',
    ROISTAT_METRIC_BUDGET: 'marketing_cost',
    ROISTAT_DIMENSION_SOURCE: 'custom_dimension_1',
    ROISTAT_DIMENSION_DOMAIN: 'custom_dimension_3',
    ROISTAT_DIMENSION_CITY: 'custom_dimension_6',
    ROISTAT_DIMENSION_LEAD_TYPE: 'order_field_21',
  });
  refreshRoistatFields_();
  return {
    message: 'Рекомендуемые поля Roistat сохранены.',
  };
}

function verifyPassword_(password) {
  const stored = PropertiesService.getScriptProperties().getProperty(CONFIG.passwordProperty);
  if (!stored) return true;
  return String(password || '') === stored;
}

function ensureServiceSheets_() {
  const ss = getWeeklyReportSpreadsheet_();
  Object.keys(CONFIG.sheets).forEach((key) => {
    const title = CONFIG.sheets[key];
    let sheet = ss.getSheetByName(title);
    if (!sheet) {
      sheet = ss.insertSheet(title);
    }
    const headers = HEADERS[title];
    const current = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
    if (current.join('|') !== headers.join('|')) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.setFrozenRows(1);
      sheet.autoResizeColumns(1, headers.length);
    }
  });
  formatServiceSheetKeys_();
}

function formatServiceSheetKeys_() {
  const ss = getWeeklyReportSpreadsheet_();
  [
    { sheet: CONFIG.sheets.months, column: 1 },
    { sheet: CONFIG.sheets.plans, column: 1 },
    { sheet: CONFIG.sheets.daily, column: 3 },
    { sheet: CONFIG.sheets.weekly, column: 1 },
    { sheet: CONFIG.sheets.brandPerformance, column: 2 },
    { sheet: CONFIG.sheets.brandPerformance, column: 3 },
    { sheet: CONFIG.sheets.brandBranches, column: 2 },
    { sheet: CONFIG.sheets.brandBranches, column: 3 },
    { sheet: CONFIG.sheets.roistatSyncLog, column: 3 },
    { sheet: CONFIG.sheets.roistatSyncLog, column: 4 },
    { sheet: CONFIG.sheets.metrikaDaily, column: 2 },
    { sheet: CONFIG.sheets.metrikaDaily, column: 3 },
    { sheet: CONFIG.sheets.amoCrmRawLeads, column: 3 },
    { sheet: CONFIG.sheets.amoCrmRawLeads, column: 4 },
    { sheet: CONFIG.sheets.amoCrmRawLeads, column: 5 },
    { sheet: CONFIG.sheets.amoCrmSyncLog, column: 3 },
    { sheet: CONFIG.sheets.amoCrmSyncLog, column: 4 },
  ].forEach((entry) => {
    const sheet = ss.getSheetByName(entry.sheet);
    if (!sheet) return;
    sheet.getRange(1, entry.column, Math.max(sheet.getMaxRows(), 1), 1).setNumberFormat('@');
  });
}

function getMonths_() {
  const plans = readObjects_(CONFIG.sheets.plans);
  return readObjects_(CONFIG.sheets.months).map((month) => decorateMonthConfig_(month, plans));
}

function getMonthData_(payload) {
  const monthKey = normalizeMonthKey_(payload.monthKey);
  const plans = readObjects_(CONFIG.sheets.plans);
  return {
    config: decorateMonthConfig_(readObjects_(CONFIG.sheets.months).find((row) => row.monthKey === monthKey) || null, plans),
    records: readObjects_(CONFIG.sheets.daily).filter((row) => row.month === monthKey).map(normalizeDailyForClient_),
    events: readObjects_(CONFIG.sheets.events).filter((event) => {
      return String(event.startDate).slice(0, 7) <= monthKey && String(event.endDate).slice(0, 7) >= monthKey;
    }).map(normalizeEventForClient_),
  };
}

function getBrandDashboard_() {
  const receivables = getBrandReceivables_();
  return {
    performance: brandPerformanceWithActualRevenue_(readObjects_(CONFIG.sheets.brandPerformance), receivables),
    branches: getBrandBranches_(),
    aliases: getBrandAliases_(),
    metrika: getMetrikaBrandSources_(),
    receivables: receivables,
  };
}

function getBrandPerformance_() {
  return brandPerformanceWithActualRevenue_(readObjects_(CONFIG.sheets.brandPerformance), getBrandReceivables_());
}

function getBrandReceivables_() {
  try {
    const spreadsheet = SpreadsheetApp.openById(CONFIG.receivablesSpreadsheetId);
    const sheet = spreadsheet.getSheetByName(CONFIG.receivablesPsSheet);
    if (!sheet) return [];

    const lastRow = Math.min(Math.max(sheet.getLastRow(), 1), 8000);
    if (lastRow < 2) return [];

    const values = sheet.getRange(1, 1, lastRow, sheet.getLastColumn()).getDisplayValues();
    const layout = findReceivablePsLayout_(values);
    const rows = layout
      ? values.slice(layout.headerRow + 1)
      : sheet.getRange(2, 19, lastRow - 1, 16).getDisplayValues();
    const byKey = {};

    rows.forEach((row) => {
      const city = normalizeReceivableCity_(layout ? row[layout.city] : row[0]);
      const date = normalizeReceivableDate_(layout ? row[layout.date] : row[7]);
      const monthKey = date ? String(date).slice(0, 7) : '';
      const revenue = salesNumber_(layout && layout.revenue >= 0 ? row[layout.revenue] : row[11]);
      const debt = salesNumber_(layout ? row[layout.debt] : row[15]);

      if (!city || !monthKey || debt <= 0) return;

      const key = monthKey + '|' + city;
      if (!byKey[key]) {
        byKey[key] = {
          monthKey: monthKey,
          city: city,
          label: monthKey + ' ' + city,
          debtAmount: 0,
          returnedAmount: 0,
          badAmount: 0,
          outstandingAmount: 0,
          debtCount: 0,
          badCount: 0,
        };
      }

      byKey[key].debtAmount += debt;
      byKey[key].outstandingAmount += debt;
      if (debt > 0) byKey[key].debtCount += 1;
      if (debt > 0 && revenue <= 0) byKey[key].badCount += 1;
    });

    return Object.keys(byKey).map((key) => {
      const item = byKey[key];
      item.debtAmount = Math.round(item.debtAmount);
      item.outstandingAmount = Math.round(item.outstandingAmount);
      return item;
    }).sort((a, b) => (a.monthKey + a.city).localeCompare(b.monthKey + b.city));
  } catch (error) {
    return [];
  }
}

function findReceivablePsLayout_(values) {
  const maxRows = Math.min(values.length, 25);
  for (let rowIndex = 0; rowIndex < maxRows; rowIndex += 1) {
    const headers = values[rowIndex].map(receivableHeaderKey_);
    const city = findReceivableColumn_(headers, ['city', 'город', 'воронка', 'направление']);
    const date = findReceivableColumn_(headers, ['date', 'дата', 'датасоздания', 'создан', 'создана']);
    const revenue = findReceivableColumn_(headers, ['revenue', 'выручка', 'потенциальнаявыручка', 'суммапродажи']);
    const debt = findReceivableColumn_(headers, [
      'debtamount',
      'задолженностьпотеории',
      'суммазадолженностипотеории',
      'задолженность',
    ]);

    if (city >= 0 && date >= 0 && debt >= 0) {
      return { headerRow: rowIndex, city: city, date: date, revenue: revenue, debt: debt };
    }
  }
  return null;
}

function findReceivableColumn_(headers, candidates) {
  const normalizedCandidates = candidates.map(receivableHeaderKey_);
  for (let index = 0; index < headers.length; index += 1) {
    if (normalizedCandidates.indexOf(headers[index]) >= 0) return index;
  }
  for (let index = 0; index < headers.length; index += 1) {
    if (normalizedCandidates.some((candidate) => headers[index].indexOf(candidate) >= 0)) return index;
  }
  return -1;
}

function receivableHeaderKey_(value) {
  return salesNormalizeText_(value).replace(/[^a-zа-я0-9]+/g, '');
}

function brandPerformanceWithActualRevenue_(records, receivables) {
  if (!receivables || !receivables.length) {
    return records.map((record) => {
      const revenue = salesNumber_(record.revenue);
      const actualRevenue = salesNumber_(record.actualRevenue || record.factRevenue) || revenue;
      return Object.assign({}, record, { actualRevenue: Math.max(0, actualRevenue) });
    });
  }

  const receivableByMonthCity = {};
  const revenueByMonthCity = {};

  receivables.forEach((row) => {
    if (!row.city) return;
    const key = row.monthKey + '|' + row.city;
    receivableByMonthCity[key] = (receivableByMonthCity[key] || 0) + salesNumber_(row.debtAmount);
  });

  records.forEach((record) => {
    const monthKey = normalizeMonthKey_(record.monthKey || record.month || record.weekStart);
    const city = normalizeReceivableCity_(record.city);
    const key = monthKey + '|' + city;
    if (!monthKey || !city) return;
    revenueByMonthCity[key] = (revenueByMonthCity[key] || 0) + Math.max(0, salesNumber_(record.revenue));
  });

  return records.map((record) => {
    const monthKey = normalizeMonthKey_(record.monthKey || record.month || record.weekStart);
    const city = normalizeReceivableCity_(record.city);
    const key = monthKey + '|' + city;
    const revenue = Math.max(0, salesNumber_(record.revenue));
    const budget = Math.max(0, salesNumber_(record.budget));
    const monthRevenue = revenueByMonthCity[key] || 0;
    const debt = receivableByMonthCity[key] || 0;
    const debtShare = monthRevenue > 0 && revenue > 0 ? debt * (revenue / monthRevenue) : 0;
    const actualRevenue = Math.max(0, Math.round(revenue - debtShare));
    return Object.assign({}, record, {
      actualRevenue: actualRevenue,
      roasFact: budget > 0 ? actualRevenue / budget : salesNumber_(record.roasFact),
    });
  });
}

function normalizeReceivableDate_(value) {
  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }
  const raw = String(value || '').trim();
  const ru = raw.match(/(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})/);
  if (ru) return ru[3] + '-' + ru[2].padStart(2, '0') + '-' + ru[1].padStart(2, '0');
  const iso = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (iso) return iso[1] + '-' + iso[2].padStart(2, '0') + '-' + iso[3].padStart(2, '0');
  return '';
}

function normalizeReceivableCity_(value) {
  const normalized = salesNormalizeText_(value);
  if (!normalized) return '';
  if (normalized.indexOf('мск') >= 0 || normalized.indexOf('москва') >= 0 || normalized.indexOf('moscow') >= 0) return 'МСК';
  if (normalized.indexOf('спб') >= 0 || normalized.indexOf('петербург') >= 0 || normalized.indexOf('spb') >= 0) return 'СПБ';
  return '';
}

function getBrandBranches_() {
  return readObjects_(CONFIG.sheets.brandBranches);
}

function getBrandAliases_() {
  return readObjects_(CONFIG.sheets.brandAliases);
}

function getSalesDepartmentDashboard_(payload) {
  const config = salesDepartmentConfigForRequest_(payload);
  const warnings = [];

  const planSnapshot = salesReadDepartmentPlan_(config, warnings);
  const planByManager = salesHasAnyObjectValues_(planSnapshot.planByManager)
    ? planSnapshot.planByManager
    : salesStaticPlanByManager_();
  const planManagerNames = salesUniqueManagers_(planSnapshot.managerNames.length ? planSnapshot.managerNames : Object.keys(planByManager));
  const authoritativeManagerNames = planManagerNames.length ? planManagerNames : salesUniqueManagers_(config.managers);
  const cachedLeads = salesReadCachedAmoLeadsForMonth_(config, warnings);
  const amo = salesReadAmoDepartmentData_(Object.assign({}, config, {
    managers: authoritativeManagerNames,
    restrictManagers: true,
  }), warnings, cachedLeads);
  const departmentAmo = salesReadAmoDepartmentData_(Object.assign({}, config, {
    managers: authoritativeManagerNames,
    restrictManagers: false,
  }), [], cachedLeads);
  const manualDeals = salesReadManualDeals_(config, warnings);
  const manualDealsByManager = manualDeals.byManager;
  const manualActualDealsByManager = manualDeals.actualByManager;
  const managerNames = authoritativeManagerNames;
  const workingDaysInMonth = salesCountWorkingDaysInMonth_(config.monthYear, config.monthIndex);
  const latestActualDate = salesLatestActualDate_(amo.daily) || salesCurrentMonthDateKey_(config);
  const workingDaysPassed = Math.max(
    1,
    latestActualDate
      ? salesCountWorkingDaysUntil_(config.monthYear, config.monthIndex, latestActualDate)
      : 1,
  );
  const activeCalendarDays = amo.daily.filter((day) => day.totalTraffic > 0 || day.totalQualified > 0 || day.totalDeals > 0).length || workingDaysPassed;

  const managers = managerNames.map((name) => {
    const plan = salesScalePlanForPeriod_(salesGetManagerValue_(planByManager, name) || salesEmptyPlan_(), config);
    const fact = salesGetManagerValue_(amo.byManager, name) || salesEmptyAmoManagerStats_(name);
    const manualActualDeals = manualActualDealsByManager[name] || 0;
    const factDeals = fact.factDeals + manualActualDeals;
    const manualRecommendedDeals = manualDealsByManager[name] || 0;
    const planFactDeals = factDeals + manualRecommendedDeals;
    const factQualified = fact.factQualified;
    const totalTraffic = fact.totalTraffic;
    const forecastDeals = salesCoefficientForecast_(planFactDeals, config, latestActualDate, 'Продажи');
    const forecastQualified = salesCoefficientForecast_(factQualified, config, latestActualDate, 'Квалы');
    const forecastAbDeals = salesCoefficientForecast_(fact.abDeals, config, latestActualDate, 'РџСЂРѕРґР°Р¶Рё');
    const forecastVipDeals = salesCoefficientForecast_(fact.vipDeals, config, latestActualDate, 'РџСЂРѕРґР°Р¶Рё');
    const forecastDistantDeals = salesCoefficientForecast_(fact.distantDeals, config, latestActualDate, 'РџСЂРѕРґР°Р¶Рё');
    const revenue = fact.revenue;
    const orderCount = fact.orderCount;

    return {
      name: name,
      displayName: name,
      planTraffic: plan.planTraffic,
      planQualified: plan.planQualified,
      planDeals: plan.planDeals,
      planVip: plan.planVip,
      planDistant: plan.planDistant,
      totalTraffic: totalTraffic,
      factQualified: factQualified,
      forecastQualified: forecastQualified,
      siteRequests: fact.applications,
      calls: fact.calls,
      quizRequests: 0,
      applications: fact.applications,
      factDeals: factDeals,
      manualActualDeals: manualActualDeals,
      manualRecommendedDeals: manualRecommendedDeals,
      planFactDeals: planFactDeals,
      forecastDeals: forecastDeals,
      forecastAbDeals: forecastAbDeals,
      forecastVipDeals: forecastVipDeals,
      forecastDistantDeals: forecastDistantDeals,
      forecastConversionToDeals: salesPercent_(forecastDeals, forecastQualified),
      lagDeals: Math.max(0, plan.planDeals - planFactDeals),
      abDeals: fact.abDeals,
      sheetFactCompletion: salesPercent_(planFactDeals, plan.planDeals),
      sheetForecastCompletion: salesPercent_(forecastDeals, plan.planDeals),
      planConversion: salesPercent_(plan.planDeals, plan.planQualified),
      factConversion: salesPercent_(factDeals, factQualified),
      totalConversion: salesPercent_(factDeals, totalTraffic),
      applicationsToDeals: salesPercent_(factDeals, fact.applications),
      mskTraffic: fact.mskTraffic,
      spbTraffic: fact.spbTraffic,
      mskQualified: fact.mskQualified,
      spbQualified: fact.spbQualified,
      mskDeals: fact.mskDeals,
      spbDeals: fact.spbDeals,
      mskConversion: salesPercent_(fact.mskDeals, fact.mskQualified),
      spbConversion: salesPercent_(fact.spbDeals, fact.spbQualified),
      vipDeals: fact.vipDeals,
      distantDeals: fact.distantDeals,
      paidDeals: fact.paidDeals,
      orderCount: orderCount,
      avgCheck: revenue !== null && orderCount ? revenue / orderCount : null,
      revenue: revenue,
      linearDealsForecast: salesLinearForecast_(planFactDeals, workingDaysPassed, workingDaysInMonth),
      linearQualifiedForecast: salesLinearForecast_(factQualified, workingDaysPassed, workingDaysInMonth),
      refusalLeads: fact.refusalLeads,
      notQualifiedLeads: fact.notQualifiedLeads,
      notQualifiedDetails: fact.notQualifiedDetails,
    };
  });

  const totals = salesBuildTotals_(managers);
  totals.refusalLeads = salesSum_(managers, (manager) => manager.refusalLeads || 0);
  totals.notQualifiedLeads = salesSum_(managers, (manager) => manager.notQualifiedLeads || 0);
  totals.notQualifiedDetails = managers.reduce((items, manager) => items.concat(manager.notQualifiedDetails || []), []);

  const departmentManagers = salesBuildDepartmentManagers_(
    departmentAmo.byManager,
    planByManager,
    manualDeals,
    config,
    latestActualDate,
    workingDaysPassed,
    workingDaysInMonth,
  );
  const departmentTotals = salesBuildTotals_(departmentManagers);
  departmentTotals.refusalLeads = salesSum_(departmentManagers, (manager) => manager.refusalLeads || 0);
  departmentTotals.notQualifiedLeads = salesSum_(departmentManagers, (manager) => manager.notQualifiedLeads || 0);
  departmentTotals.notQualifiedDetails = departmentManagers.reduce((items, manager) => items.concat(manager.notQualifiedDetails || []), []);

  return {
    rop: config.rop,
    monthKey: config.monthKey,
    monthLabel: config.monthLabel,
    periodMode: config.periodMode,
    periodLabel: config.periodLabel,
    periodStart: config.periodStart,
    periodEnd: config.periodEnd,
    planLabel: planSnapshot.planLabel || SALES_DEPARTMENT_STATIC_PLAN_LABEL,
    latestActualDate: latestActualDate,
    workingDaysPassed: workingDaysPassed,
    workingDaysInMonth: workingDaysInMonth,
    activeCalendarDays: activeCalendarDays,
    managers: managers,
    daily: salesApplyManualDealsToDaily_(departmentAmo.daily, manualDeals.byDate, manualDeals.actualByDate),
    manualRecommendedByDate: manualDeals.byDate,
    manualRecommendedByDateByManager: manualDeals.byManagerDate,
    manualActualByDate: manualDeals.actualByDate,
    manualActualByDateByManager: manualDeals.actualByManagerDate,
    totals: totals,
    departmentTotals: departmentTotals,
    managerSources: salesReadManagerSources_(config, warnings),
    warnings: warnings,
    sourceLinks: {
      dynamics: getAmoCrmStatus_().apiDomain,
      plans: 'https://docs.google.com/spreadsheets/d/' + config.planSpreadsheetId + '/edit',
    },
  };
}

function salesBuildDepartmentManagers_(amoByManager, planByManager, manualDeals, config, latestActualDate, workingDaysPassed, workingDaysInMonth) {
  const names = salesUniqueManagers_(
    Object.keys(amoByManager || {}).concat(Object.keys(planByManager || {})).concat(Object.keys((manualDeals && manualDeals.actualByManager) || {})),
  );
  return names.map((name) => {
    const plan = salesScalePlanForPeriod_(salesGetManagerValue_(planByManager, name) || salesEmptyPlan_(), config);
    const fact = salesGetManagerValue_(amoByManager, name) || salesEmptyAmoManagerStats_(name);
    const manualActualDeals = (manualDeals && manualDeals.actualByManager && manualDeals.actualByManager[name]) || 0;
    const manualRecommendedDeals = (manualDeals && manualDeals.byManager && manualDeals.byManager[name]) || 0;
    const factDeals = fact.factDeals + manualActualDeals;
    const planFactDeals = factDeals + manualRecommendedDeals;
    const factQualified = fact.factQualified;
    const totalTraffic = fact.totalTraffic;
    const forecastDeals = salesCoefficientForecast_(planFactDeals, config, latestActualDate, 'РџСЂРѕРґР°Р¶Рё');
    const forecastQualified = salesCoefficientForecast_(factQualified, config, latestActualDate, 'РљРІР°Р»С‹');
    const revenue = fact.revenue;
    const orderCount = fact.orderCount;

    return {
      name: name,
      displayName: name,
      planTraffic: plan.planTraffic,
      planQualified: plan.planQualified,
      planDeals: plan.planDeals,
      planVip: plan.planVip,
      planDistant: plan.planDistant,
      totalTraffic: totalTraffic,
      factQualified: factQualified,
      forecastQualified: forecastQualified,
      siteRequests: fact.applications,
      calls: fact.calls,
      quizRequests: 0,
      applications: fact.applications,
      factDeals: factDeals,
      manualActualDeals: manualActualDeals,
      manualRecommendedDeals: manualRecommendedDeals,
      planFactDeals: planFactDeals,
      forecastDeals: forecastDeals,
      forecastAbDeals: salesCoefficientForecast_(fact.abDeals, config, latestActualDate, 'РџСЂРѕРґР°Р¶Рё'),
      forecastVipDeals: salesCoefficientForecast_(fact.vipDeals, config, latestActualDate, 'РџСЂРѕРґР°Р¶Рё'),
      forecastDistantDeals: salesCoefficientForecast_(fact.distantDeals, config, latestActualDate, 'РџСЂРѕРґР°Р¶Рё'),
      forecastConversionToDeals: salesPercent_(forecastDeals, forecastQualified),
      lagDeals: Math.max(0, plan.planDeals - planFactDeals),
      abDeals: fact.abDeals,
      sheetFactCompletion: salesPercent_(planFactDeals, plan.planDeals),
      sheetForecastCompletion: salesPercent_(forecastDeals, plan.planDeals),
      planConversion: salesPercent_(plan.planDeals, plan.planQualified),
      factConversion: salesPercent_(factDeals, factQualified),
      totalConversion: salesPercent_(factDeals, totalTraffic),
      applicationsToDeals: salesPercent_(factDeals, fact.applications),
      mskTraffic: fact.mskTraffic,
      spbTraffic: fact.spbTraffic,
      mskQualified: fact.mskQualified,
      spbQualified: fact.spbQualified,
      mskDeals: fact.mskDeals,
      spbDeals: fact.spbDeals,
      mskConversion: salesPercent_(fact.mskDeals, fact.mskQualified),
      spbConversion: salesPercent_(fact.spbDeals, fact.spbQualified),
      vipDeals: fact.vipDeals,
      distantDeals: fact.distantDeals,
      paidDeals: fact.paidDeals,
      orderCount: orderCount,
      avgCheck: revenue !== null && orderCount ? revenue / orderCount : null,
      revenue: revenue,
      linearDealsForecast: salesLinearForecast_(planFactDeals, workingDaysPassed, workingDaysInMonth),
      linearQualifiedForecast: salesLinearForecast_(factQualified, workingDaysPassed, workingDaysInMonth),
      refusalLeads: fact.refusalLeads,
      notQualifiedLeads: fact.notQualifiedLeads,
      notQualifiedDetails: fact.notQualifiedDetails,
    };
  });
}

function salesDepartmentConfigForRequest_(payload) {
  const base = {};
  Object.keys(SALES_DEPARTMENT_CONFIG).forEach((key) => {
    base[key] = SALES_DEPARTMENT_CONFIG[key];
  });
  const monthKey = String(payload && payload.monthKey ? payload.monthKey : SALES_DEPARTMENT_CONFIG.monthKey).trim();
  const match = monthKey.match(/^(\d{4})-(\d{2})$/);
  if (!match) return base;
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const names = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  base.monthKey = monthKey;
  base.monthYear = year;
  base.monthIndex = monthIndex;
  base.monthLabel = names[monthIndex] + ' ' + year;
  const safePayload = payload || {};
  const period = safePayload.period ? safePayload.period : {};
  const mode = String(period.mode || safePayload.periodMode || 'month').trim() || 'month';
  const periodStart = salesNormalizeDateKey_(period.startDate || safePayload.periodStart || '');
  const periodEnd = salesNormalizeDateKey_(period.endDate || safePayload.periodEnd || '');
  base.periodMode = mode;
  base.periodLabel = String(period.label || safePayload.periodLabel || '').trim();
  base.periodStart = mode === 'all' ? '' : (periodStart || monthKey + '-01');
  base.periodEnd = mode === 'all' ? '' : (periodEnd || monthKey + '-' + String(new Date(year, monthIndex + 1, 0).getDate()).padStart(2, '0'));
  return base;
}

function salesReadAmoDepartmentData_(config, warnings, cachedLeads) {
  const byManager = {};
  const daily = salesCreateAmoDaily_(config);
  let dictionaries = { users: {}, pipelines: {}, statuses: {} };
  let leads = [];
  const debug = {
    loaded: 0,
    accepted: 0,
    excludedNoCity: 0,
    excludedMessagesPipeline: 0,
    excludedMessagesType: 0,
    excludedManager: 0,
    createdInMonth: 0,
    closedWonInMonth: 0,
  };

  try {
    leads = Array.isArray(cachedLeads) ? cachedLeads : salesReadCachedAmoLeadsForMonth_(config, warnings);
    if (!leads.length) {
      warnings.push('amoCRM: кэш сделок пустой. Нажмите обновить, чтобы сохранить слой AmoCRM_Raw_Leads.');
    }
    debug.loaded = leads.length;
  } catch (error) {
    warnings.push('amoCRM: не удалось загрузить сделки: ' + salesErrorMessage_(error));
  }

  leads.forEach((lead) => {
    const normalized = salesNormalizeAmoLead_(lead, dictionaries, config);
    const leadFacts = salesAmoLeadFacts_(lead, dictionaries, config);
    const hasLead = leadFacts && leadFacts.createdInMonth;
    const sale = salesAmoSalesFacts_(lead, dictionaries, config);
    const hasSale = sale && sale.closedInMonth;
    if ((!normalized || normalized.exclude) && !hasSale && !hasLead) {
      if (normalized && normalized.excludeReason === 'noCity') debug.excludedNoCity += 1;
      if (normalized && normalized.excludeReason === 'messagesPipeline') debug.excludedMessagesPipeline += 1;
      if (normalized && normalized.excludeReason === 'messagesType') debug.excludedMessagesType += 1;
      return;
    }
    const managerName = hasSale ? sale.manager : (normalized && !normalized.exclude ? normalized.manager : leadFacts.manager);
    const canonicalManager = salesCanonicalManagerName_(managerName, config.managers);
    if (config.restrictManagers && !canonicalManager) {
      debug.excludedManager += 1;
      return;
    }
    debug.accepted += 1;
    const manager = canonicalManager || managerName || 'Без ответственного';
    const item = byManager[manager] || salesEmptyAmoManagerStats_(manager);

    if (hasLead) {
      debug.createdInMonth += 1;
      item.totalTraffic += 1;
      if (leadFacts.city === 'МСК') item.mskTraffic += 1;
      if (leadFacts.city === 'СПБ') item.spbTraffic += 1;
      if (leadFacts.leadType === 'call') item.calls += 1;
      else item.applications += 1;

      const createdDay = daily[leadFacts.createdDate];
      if (createdDay) {
        createdDay.totalTraffic += 1;
        if (leadFacts.city === 'МСК') createdDay.mskTraffic += 1;
        if (leadFacts.city === 'СПБ') createdDay.spbTraffic += 1;
      }
    }

    if (normalized && !normalized.exclude && !normalized.isReferral && !normalized.isOmQualified && normalized.createdInMonth) {
      const createdDay = daily[normalized.createdDate];
      if (normalized.isQualified) {
        if (!normalized.isOmQualified) {
          item.factQualified += 1;
          if (normalized.city === 'МСК') item.mskQualified += 1;
          if (normalized.city === 'СПБ') item.spbQualified += 1;
          if (createdDay) {
            createdDay.totalQualified += 1;
            if (normalized.city === 'МСК') createdDay.mskQualified += 1;
            if (normalized.city === 'СПБ') createdDay.spbQualified += 1;
          }
        }
      } else if (normalized.isNotQualifiedYet) {
        const detail = {
          id: normalized.id,
          leadId: normalized.leadId,
          name: normalized.name,
          date: normalized.createdDate,
          manager: manager,
          city: normalized.city,
          stage: normalized.stage,
          pipeline: normalized.pipeline,
          type: normalized.typeLabel,
          url: normalized.url,
        };
        item.notQualifiedLeads += 1;
        item.notQualifiedDetails.push(detail);
      } else {
        item.refusalLeads += 1;
      }
    }

    if (hasSale) {
      debug.closedWonInMonth += 1;
      const dealCount = salesAmoDealCount_(sale);
      item.factDeals += dealCount;
      item.orderCount += dealCount;
      item.paidDeals += dealCount;
      item.revenue += sale.budget;
      if (sale.city === 'МСК') item.mskDeals += dealCount;
      if (sale.city === 'СПБ') item.spbDeals += dealCount;
      if (sale.isVip) item.vipDeals += 1;
      if (sale.isDistant) item.distantDeals += 1;
      if (sale.isAB) item.abDeals += dealCount;

      const closedDay = daily[sale.closedDate];
      if (closedDay) {
        closedDay.totalDeals += dealCount;
        if (sale.city === 'МСК') closedDay.mskDeals += dealCount;
        if (sale.city === 'СПБ') closedDay.spbDeals += dealCount;
      }
    }

    byManager[manager] = item;
  });

  Object.keys(byManager).forEach((manager) => {
    byManager[manager].notQualifiedDetails = byManager[manager].notQualifiedDetails
      .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
      .slice(0, 300);
  });

  warnings.push(
    'amoCRM: принято в отчет ' + debug.accepted
      + ' из ' + debug.loaded
      + '; создано в месяце ' + debug.createdInMonth
      + '; продаж в месяце ' + debug.closedWonInMonth
      + '; без города ' + debug.excludedNoCity
      + '; сообщения-воронка ' + debug.excludedMessagesPipeline
      + '; сообщения-тип ' + debug.excludedMessagesType
      + '; не из списка Дакоро ' + debug.excludedManager
      + '.',
  );

  return {
    byManager: byManager,
    daily: Object.keys(daily).sort().map((key) => daily[key]),
    debug: debug,
  };
}

function salesEmptyAmoManagerStats_(name) {
  return {
    name: name,
    totalTraffic: 0,
    factQualified: 0,
    factDeals: 0,
    mskTraffic: 0,
    spbTraffic: 0,
    mskQualified: 0,
    spbQualified: 0,
    mskDeals: 0,
    spbDeals: 0,
    calls: 0,
    applications: 0,
    vipDeals: 0,
    distantDeals: 0,
    paidDeals: 0,
    orderCount: 0,
    revenue: 0,
    abDeals: 0,
    refusalLeads: 0,
    notQualifiedLeads: 0,
    notQualifiedDetails: [],
  };
}

function salesScalePlanForPeriod_(plan, config) {
  if (!config || config.periodMode === 'month' || config.periodMode === 'all') return plan;
  const start = salesNormalizeDateKey_(config.periodStart);
  const end = salesNormalizeDateKey_(config.periodEnd);
  if (!start || !end || start.slice(0, 7) !== config.monthKey || end.slice(0, 7) !== config.monthKey) return plan;
  const totalDays = new Date(config.monthYear, config.monthIndex + 1, 0).getDate();
  const startDay = Math.max(1, Number(start.slice(8, 10)) || 1);
  const endDay = Math.min(totalDays, Number(end.slice(8, 10)) || totalDays);
  const ratio = Math.max(1, endDay - startDay + 1) / totalDays;
  return {
    planTraffic: Math.round(salesNumber_(plan.planTraffic) * ratio),
    planQualified: Math.round(salesNumber_(plan.planQualified) * ratio),
    planDeals: Math.round(salesNumber_(plan.planDeals) * ratio),
    planVip: Math.round(salesNumber_(plan.planVip) * ratio),
    planDistant: Math.round(salesNumber_(plan.planDistant) * ratio),
  };
}

function salesCreateAmoDaily_(config) {
  const result = {};
  const daysInMonth = new Date(config.monthYear, config.monthIndex + 1, 0).getDate();
  const weekdays = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(config.monthYear, config.monthIndex, day);
    const key = config.monthKey + '-' + String(day).padStart(2, '0');
    result[key] = {
      key: key,
      label: String(day).padStart(2, '0'),
      weekday: weekdays[date.getDay()],
      totalTraffic: 0,
      mskTraffic: 0,
      spbTraffic: 0,
      totalQualified: 0,
      mskQualified: 0,
      spbQualified: 0,
      totalDeals: 0,
      mskDeals: 0,
      spbDeals: 0,
    };
  }
  return result;
}

function salesFetchAmoDictionaries_() {
  const users = {};
  const pipelines = {};
  const statuses = {};

  try {
    const usersResponse = fetchAmoCrmEndpoint_('/api/v4/users', { limit: 250 });
    const userRows = usersResponse && usersResponse._embedded && Array.isArray(usersResponse._embedded.users)
      ? usersResponse._embedded.users
      : [];
    userRows.forEach((user) => {
      if (user && user.id) users[String(user.id)] = user.name || user.id;
    });
  } catch (ignore) {}

  const pipelinesResponse = fetchAmoCrmEndpoint_('/api/v4/leads/pipelines', { limit: 250 });
  const pipelineRows = pipelinesResponse && pipelinesResponse._embedded && Array.isArray(pipelinesResponse._embedded.pipelines)
    ? pipelinesResponse._embedded.pipelines
    : [];
  pipelineRows.forEach((pipeline) => {
    if (!pipeline || !pipeline.id) return;
    const pipelineId = String(pipeline.id);
    pipelines[pipelineId] = pipeline.name || pipelineId;
    const statusRows = pipeline._embedded && Array.isArray(pipeline._embedded.statuses)
      ? pipeline._embedded.statuses
      : [];
    statusRows.forEach((status) => {
      if (status && status.id) statuses[pipelineId + ':' + String(status.id)] = status.name || status.id;
    });
  });

  return { users: users, pipelines: pipelines, statuses: statuses };
}

function salesFetchAmoLeadsForMonth_(config, warnings, dictionaries) {
  const fromDate = config.monthKey + '-01';
  const lastDay = new Date(config.monthYear, config.monthIndex + 1, 0).getDate();
  const toDate = config.monthKey + '-' + String(lastDay).padStart(2, '0');
  return salesFetchAmoLeadsForDateRange_(fromDate, toDate, warnings, dictionaries);
}

function salesFetchAmoLeadsForDateRange_(fromDate, toDate, warnings, dictionaries) {
  const byId = {};
  const pipelineIds = salesTargetPipelineIds_(dictionaries);
  const pipelineNames = pipelineIds.map((pipelineId) => dictionaries.pipelines[pipelineId] || pipelineId);
  const stats = { created: 0, closed: 0, updated: 0 };

  if (!pipelineIds.length) {
    const available = Object.keys(dictionaries.pipelines || {}).map((pipelineId) => dictionaries.pipelines[pipelineId]).filter(Boolean).slice(0, 12);
    warnings.push('amoCRM: не найдены воронки МСК АШ / СПБ АШ. Доступные воронки: ' + (available.join(', ') || 'пусто') + '.');
    throw new Error(warnings[warnings.length - 1]);
  }

  function addRows(rows) {
    (rows || []).forEach((lead) => {
      if (lead && lead.id) byId[String(lead.id)] = lead;
    });
  }

  pipelineIds.forEach((pipelineId) => {
    const createdRows = fetchAmoCrmLeadsByDateField_(fromDate, toDate, 'created_at', pipelineId, 80, warnings);
    stats.created += createdRows.length;
    addRows(createdRows);

    try {
      const closedRows = fetchAmoCrmLeadsByDateField_(fromDate, toDate, 'closed_at', pipelineId, 80, warnings);
      stats.closed += closedRows.length;
      addRows(closedRows);
    } catch (error) {
      warnings.push('amoCRM: фильтр по дате завершения не сработал для воронки ' + (dictionaries.pipelines[pipelineId] || pipelineId) + ', продажи считаются по сделкам из периода создания.');
      throw error;
    }

    // Reopened older leads may have closed_at cleared; only updated_at reveals
    // their current status so previously confirmed arrival cohorts can decrease.
    try {
      const updatedRows = fetchAmoCrmLeadsByDateField_(fromDate, toDate, 'updated_at', pipelineId, 80, warnings);
      stats.updated += updatedRows.length;
      addRows(updatedRows);
    } catch (error) {
      warnings.push('amoCRM: неполная выгрузка изменений для воронки ' + (dictionaries.pipelines[pipelineId] || pipelineId) + '; сохранённые факты не изменены.');
      throw error;
    }
  });

  warnings.push('amoCRM: воронки отчета: ' + pipelineNames.join(', ') + '. Загружено созданных: ' + stats.created + ', завершенных: ' + stats.closed + ', изменённых: ' + stats.updated + ', уникальных: ' + Object.keys(byId).length + '.');

  return Object.keys(byId).map((key) => byId[key]);
}

function salesTargetPipelineIds_(dictionaries) {
  const pipelines = dictionaries && dictionaries.pipelines ? dictionaries.pipelines : {};
  return Object.keys(pipelines).filter((pipelineId) => salesAmoCity_(pipelines[pipelineId]));
}

function fetchAmoCrmLeadsByDateField_(fromDate, toDate, fieldName, pipelineId, maxPages, warnings, options) {
  const dateFrom = Math.floor(Utilities.parseDate(fromDate + ' 00:00:00', Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss').getTime() / 1000);
  const dateTo = Math.floor(Utilities.parseDate(toDate + ' 23:59:59', Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss').getTime() / 1000);
  const result = [];
  const safeMaxPages = Math.max(1, Number(maxPages || 18));

  for (let page = 1; page <= safeMaxPages; page += 1) {
    const params = {
      limit: 250,
      page: page,
      with: 'loss_reason',
    };
    params['filter[' + fieldName + '][from]'] = dateFrom;
    params['filter[' + fieldName + '][to]'] = dateTo;
    if (pipelineId) params['filter[pipeline_id]'] = pipelineId;
    let response = null;
    try {
      response = fetchAmoCrmEndpoint_('/api/v4/leads', params, options);
    } catch (error) {
      if (warnings) warnings.push('amoCRM: страница ' + page + ' не загрузилась (' + fieldName + ':' + pipelineId + '), сохранено уже ' + result.length + ' сделок: ' + salesErrorMessage_(error));
      throw new Error('amoCRM: неполная выгрузка ' + fieldName + ', страница ' + page + '. ' + sanitizeAmoCrmText_(salesErrorMessage_(error)));
    }
    const leads = response && response._embedded && Array.isArray(response._embedded.leads)
      ? response._embedded.leads
      : [];
    if (!leads.length) {
      if (options && options.strictLeadList && response._links && response._links.next) {
        throw new Error('amoCRM: пустая страница содержит продолжение; этап не подтверждён.');
      }
      break;
    }
    result.push.apply(result, leads);
    if (options && options.strictLeadList && response._links && response._links.next != null
      && (!response._links.next || typeof response._links.next.href !== 'string' || !response._links.next.href.trim())) {
      throw new Error('amoCRM: некорректная ссылка продолжения; этап не подтверждён.');
    }
    if (!response._links || !response._links.next || !response._links.next.href) break;
    if (page === safeMaxPages && warnings) {
      warnings.push('amoCRM: загрузка ' + fieldName + ' остановлена по лимиту страниц, уже загружено сделок ' + result.length + '.');
      throw new Error(warnings[warnings.length - 1]);
    }
  }
  return result;
}

function salesReadCachedAmoLeadsForMonth_(config, warnings) {
  let rows = [];
  try {
    rows = readAmoCrmRawLeadObjectsFast_();
  } catch (error) {
    warnings.push('amoCRM: не удалось прочитать кэш AmoCRM_Raw_Leads: ' + salesErrorMessage_(error));
    return [];
  }

  const leads = [];
  rows.forEach((row) => {
    const lead = salesAmoLeadFromCachedRecord_(row);
    if (!lead) return;
    const createdDate = lead.cachedNormalized.createdDate;
    const nativeClosedDate = salesAmoDate_('', lead.closed_at);
    if (!salesDateInReportPeriod_(createdDate, config)
      && !salesDateInReportPeriod_(nativeClosedDate, config)) return;
    leads.push(lead);
  });

  if (leads.length) {
    warnings.push('amoCRM: отчет прочитал сохраненный слой AmoCRM_Raw_Leads, сделок за месяц: ' + leads.length + '.');
  }
  return leads;
}

function readAmoCrmRawLeadObjectsFast_() {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.amoCrmRawLeads);
  if (!sheet || sheet.getLastRow() < 2) return [];
  const rowCount = sheet.getLastRow() - 1;
  const lastColumn = sheet.getLastColumn();
  const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0].map((header) => String(header || '').trim());
  const required = [
    'id',
    'leadId',
    'createdAt',
    'updatedAt',
    'closedAt',
    'name',
    'price',
    'pipelineId',
    'pipelineName',
    'statusId',
    'statusName',
    'responsibleUserId',
    'responsibleUserName',
    'city',
    'managerName',
    'stageName',
    'typeLabel',
    'leadType',
    'createdDate',
    'closedDate',
    'isQualified',
    'isNotQualifiedYet',
    'isWon',
    'isVip',
    'isDistant',
    'isAB',
    'isDoubleAB',
    'category',
    'budget',
    'excludeReason',
    'source',
    'contactIds',
    'lossReasonId',
    'lossReasonName',
    'syncedAt',
  ];
  const ranges = [];
  required.map((header) => ({ header: header, index: headers.indexOf(header) }))
    .filter((column) => column.index >= 0)
    .sort((left, right) => left.index - right.index)
    .forEach((column) => {
      const previous = ranges[ranges.length - 1];
      if (previous && column.index === previous.end + 1) {
        previous.end = column.index;
        previous.columns.push(column);
      } else {
        ranges.push({ start: column.index, end: column.index, columns: [column] });
      }
    });
  const columns = {};
  // Read adjacent scalar columns and compact contact IDs together; large JSON stays excluded.
  ranges.forEach((range) => {
    const values = sheet.getRange(2, range.start + 1, rowCount, range.end - range.start + 1).getValues();
    range.columns.forEach((column) => {
      columns[column.header] = { values: values, offset: column.index - range.start };
    });
  });
  const rows = [];
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
    const row = {};
    let hasValue = false;
    required.forEach((header) => {
      const column = columns[header];
      const value = column ? column.values[rowIndex][column.offset] : '';
      row[header] = value;
      if (value !== '' && value !== null && value !== undefined) hasValue = true;
    });
    if (hasValue) rows.push(row);
  }
  return typeof amoMonthRefreshFilterCachedRecords_ === 'function' ? amoMonthRefreshFilterCachedRecords_(rows) : rows;
}

function salesAmoLeadFromCachedRecord_(record) {
  const leadId = String(record.leadId || '').trim();
  if (!leadId) return null;
  const createdAt = salesCachedDateTimeString_(record.createdAt);
  const closedAt = salesCachedDateTimeString_(record.closedAt);
  const createdDate = salesAmoCachedCreatedDate_(record);
  const closedDate = salesCachedDateOnlyString_(record.closedDate) || String(closedAt).slice(0, 10);
  const city = salesValidCachedCity_(record.city);
  const isDoubleAB = salesAmoIsDoubleAB_(record.category) || salesParseBoolean_(record.isDoubleAB);
  const cachedNormalized = {
    id: 'amocrm-lead-' + leadId,
    leadId: leadId,
    name: String(record.name || ''),
    pipeline: String(record.pipelineName || record.pipelineId || ''),
    stage: String(record.stageName || record.statusName || record.statusId || ''),
    city: city,
    manager: String(record.managerName || record.responsibleUserName || record.responsibleUserId || '').trim(),
    createdDate: createdDate,
    closedDate: closedDate,
    isQualified: salesParseBoolean_(record.isQualified),
    isNotQualifiedYet: salesParseBoolean_(record.isNotQualifiedYet),
    isWon: salesParseBoolean_(record.isWon),
    isVip: salesParseBoolean_(record.isVip),
    isDistant: salesParseBoolean_(record.isDistant),
    isAB: isDoubleAB,
    isDoubleAB: isDoubleAB,
    category: String(record.category || ''),
    budget: Number(record.budget || record.price || 0) || 0,
    leadType: String(record.leadType || ''),
    typeLabel: String(record.typeLabel || ''),
    source: String(record.source || ''),
    url: '',
    excludeReason: String(record.excludeReason || (!city ? 'noCity' : '')),
    lossReasonId: String(record.lossReasonId || '').trim(),
    lossReasonName: String(record.lossReasonName || '').trim(),
  };
  return {
    id: leadId,
    name: cachedNormalized.name,
    price: cachedNormalized.budget,
    pipeline_id: record.pipelineId || '',
    pipeline_name: record.pipelineName || '',
    status_id: record.statusId || '',
    status_name: record.statusName || '',
    responsible_user_id: record.responsibleUserId || '',
    responsible_user_name: record.responsibleUserName || '',
    source_name: record.source || '',
    loss_reason_id: cachedNormalized.lossReasonId,
    loss_reason: cachedNormalized.lossReasonName ? { name: cachedNormalized.lossReasonName } : null,
    created_at: salesTimestampFromCachedDate_(createdAt),
    updated_at: salesTimestampFromCachedDate_(record.updatedAt),
    closed_at: salesTimestampFromCachedDate_(closedAt),
    custom_fields_values: [],
    cachedNormalized: cachedNormalized,
  };
}

function salesCachedDateOnlyString_(value) {
  const date = salesCachedDateObject_(value);
  if (date) return Utilities.formatDate(date, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const text = String(value || '').trim();
  return text ? text.slice(0, 10) : '';
}

function salesCachedDateTimeString_(value) {
  const date = salesCachedDateObject_(value);
  if (date) return Utilities.formatDate(date, 'GMT', 'yyyy-MM-dd HH:mm:ss');
  return String(value || '').trim();
}

/** Native amoCRM creation is the cohort clock; old custom dates are legacy fallbacks only. */
function salesAmoNativeCreatedDate_(unixValue) {
  const timestamp = Number(unixValue || 0);
  if (!Number.isFinite(timestamp) || timestamp <= 0) return '';
  const date = new Date(timestamp * 1000);
  return isNaN(date.getTime()) ? '' : Utilities.formatDate(date, 'Europe/Moscow', 'yyyy-MM-dd');
}

function salesAmoCachedCreatedDate_(record) {
  const nativeTimestamp = salesTimestampFromCachedDate_(salesCachedDateTimeString_(record.createdAt));
  return salesAmoNativeCreatedDate_(nativeTimestamp) || salesCachedDateOnlyString_(record.createdDate);
}

function salesAmoCreatedDate_(lead, fields) {
  const nativeDate = salesAmoNativeCreatedDate_(lead.created_at);
  if (nativeDate) return nativeDate;
  return salesCachedDateOnlyString_((lead.cachedNormalized || {}).createdDate)
    || salesAmoDate_(salesAmoField_(fields || salesAmoFieldMap_(lead.custom_fields_values || []), ['дата создания']), '');
}

function salesCachedDateObject_(value) {
  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) {
    return value;
  }
  const text = String(value || '').trim();
  if (!text || /^\d{4}-\d{2}-\d{2}/.test(text)) return null;
  const parsed = new Date(text);
  return isNaN(parsed.getTime()) ? null : parsed;
}

function salesValidCachedCity_(value) {
  const text = String(value || '').trim();
  return text === 'МСК' || text === 'СПБ' ? text : '';
}

function salesParseBoolean_(value) {
  const text = String(value || '').trim().toLowerCase();
  return value === true || value === 1 || text === 'true' || text === 'yes' || text === 'да' || text === '1';
}

function salesParseJsonSafe_(value) {
  const text = String(value || '').trim();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch (ignore) {
    return null;
  }
}

function salesTimestampFromCachedDate_(value) {
  const text = String(value || '').trim();
  if (!text) return '';
  const date = new Date(text.replace(' ', 'T') + (text.indexOf('Z') >= 0 ? '' : 'Z'));
  const millis = date.getTime();
  return Number.isFinite(millis) ? Math.floor(millis / 1000) : '';
}

function salesAmoIsClosedLostChat_(stageName, lead) {
  const statusId = String((lead && (lead.status_id || lead.statusId)) || '').trim();
  const closedLost = statusId ? statusId === '143'
    : salesNormalizeLabel_(stageName).indexOf(salesNormalizeLabel_('Закрыто и не реализовано')) === 0;
  if (!closedLost) return false;
  const lossReasonId = String((lead && (lead.loss_reason_id || lead.lossReasonId)) || '').trim();
  if (lossReasonId) return lossReasonId === '23625702';
  const parenthetical = String(stageName || '').match(/\(([^)]*)\)/);
  const lossReasonName = parenthetical ? parenthetical[1] : salesAmoLossReasonName_(lead);
  return salesNormalizeText_(lossReasonName) === 'чат';
}

function salesNormalizeAmoLead_(lead, dictionaries, config) {
  if (lead && lead.cachedNormalized) {
    const cached = lead.cachedNormalized;
    const cachedMessageType = cached.excludeReason === 'messagesType'
      || salesNormalizeText_(cached.typeLabel).indexOf('сообщ') >= 0;
    // Re-evaluate current Chat and message-type rules, including formerly admitted cache rows.
    if (cached.excludeReason === 'closedLostChat' || cached.excludeReason === 'messagesType') {
      cached.excludeReason = '';
      cached.city = cached.city || salesAmoCity_(cached.pipeline);
    }
    if (cached.excludeReason || !cached.city) {
      return {
        exclude: true,
        excludeReason: cached.excludeReason || 'noCity',
        pipeline: cached.pipeline,
        stage: cached.stage,
        typeLabel: cached.typeLabel,
      };
    }
    if (salesAmoIsClosedLostChat_(cached.stage, lead)) {
      return { exclude: true, excludeReason: 'closedLostChat', city: cached.city, pipeline: cached.pipeline,
        stage: cached.stage, typeLabel: cached.typeLabel };
    }
    if (cachedMessageType) {
      cached.excludeReason = 'messagesType';
      return { exclude: true, excludeReason: 'messagesType', city: cached.city, pipeline: cached.pipeline,
        stage: cached.stage, typeLabel: cached.typeLabel };
    }
    cached.createdDate = salesAmoCreatedDate_(lead);
    cached.createdInMonth = salesDateInReportPeriod_(cached.createdDate, config);
    cached.closedInMonth = salesDateInReportPeriod_(cached.closedDate, config);
    cached.isWon = Boolean(cached.isWon) || salesAmoIsWon_(cached.stage, lead.status_id || cached.statusId);
    cached.isQualified = salesAmoIsQualified_(cached.stage, lead);
    cached.isOmQualified = cached.isQualified && (salesAmoIsOmRefusal_(cached.stage, lead)
      || salesAmoIsOmOwner_(lead, dictionaries, cached.manager));
    cached.isReferral = salesAmoIsReferralSource_(cached.source) || salesAmoIsReferralOwner_(lead, dictionaries);
    cached.isNotQualifiedYet = !cached.isQualified && (Boolean(cached.isNotQualifiedYet) || salesAmoIsNotQualifiedYet_(cached.stage));
    return cached;
  }
  const fields = salesAmoFieldMap_(lead.custom_fields_values || []);
  const pipelineId = String(lead.pipeline_id || '');
  const statusId = String(lead.status_id || '');
  const pipeline = lead.pipeline_name || dictionaries.pipelines[pipelineId] || pipelineId;
  const stage = lead.status_name || dictionaries.statuses[pipelineId + ':' + statusId] || statusId;
  const typeLabel = salesAmoField_(fields, ['тип лида', 'тип обращения']);
  const city = salesAmoCity_(pipeline);
  const excludedByPipeline = salesNormalizeText_(pipeline).indexOf('сообщ') >= 0;
  if (!city || excludedByPipeline) {
    return {
      exclude: true,
      excludeReason: excludedByPipeline ? 'messagesPipeline' : 'noCity',
      pipeline: pipeline,
      stage: stage,
      typeLabel: typeLabel,
    };
  }
  if (salesAmoIsClosedLostChat_(stage, lead)) {
    return { exclude: true, excludeReason: 'closedLostChat', city: city, pipeline: pipeline,
      stage: stage, typeLabel: typeLabel };
  }
  if (salesNormalizeText_(typeLabel).indexOf('сообщ') >= 0) {
    return { exclude: true, excludeReason: 'messagesType', city: city, pipeline: pipeline,
      stage: stage, typeLabel: typeLabel };
  }

  const manager = salesAmoField_(fields, ['отв-ный', 'отв ный', 'ответственный', 'ответственный менеджер'])
    || lead.responsible_user_name
    || dictionaries.users[String(lead.responsible_user_id || '')]
    || String(lead.responsible_user_id || '').trim()
    || 'Без ответственного';
  const createdDate = salesAmoCreatedDate_(lead, fields);
  const closedDate = salesAmoDate_(salesAmoField_(fields, ['дата завершения', 'дата оплаты']), lead.closed_at);
  const won = salesAmoIsWon_(stage, statusId);
  const qualified = salesAmoIsQualified_(stage, lead);
  const notQualifiedYet = !qualified && salesAmoIsNotQualifiedYet_(stage);
  const category = salesAmoField_(fields, ['категория']);
  const format = salesAmoField_(fields, ['формат']);
  const vip = salesAmoField_(fields, ['вип пакет', 'vip пакет']);
  const budget = Number(lead.price || salesAmoField_(fields, ['бюджет']) || 0) || 0;
  const source = amoCrmLeadSource_(lead, lead.custom_fields_values || []);

  return {
    id: 'amocrm-lead-' + String(lead.id || ''),
    leadId: String(lead.id || ''),
    name: String(lead.name || ''),
    pipeline: pipeline,
    stage: stage,
    city: city,
    manager: String(manager || '').trim(),
    createdDate: createdDate,
    closedDate: closedDate,
    createdInMonth: salesDateInReportPeriod_(createdDate, config),
    closedInMonth: salesDateInReportPeriod_(closedDate, config),
    isQualified: qualified,
    isOmQualified: qualified && (salesAmoIsOmRefusal_(stage, lead)
      || salesAmoIsOmOwner_(lead, dictionaries, manager)),
    isNotQualifiedYet: notQualifiedYet,
    isWon: won,
    isVip: salesNormalizeText_(vip) === 'да',
    isDistant: salesNormalizeText_(format) === 'онлайн',
    isAB: salesAmoIsAB_(category),
    isDoubleAB: salesAmoIsDoubleAB_(category),
    category: category,
    budget: budget,
    leadType: salesAmoLeadType_(typeLabel),
    typeLabel: typeLabel,
    source: source,
    isReferral: salesAmoIsReferralSource_(source) || salesAmoIsReferralOwner_(lead, dictionaries),
    lossReasonId: String(lead.loss_reason_id || '').trim(),
    lossReasonName: salesAmoLossReasonName_(lead),
    url: '',
  };
}

function getAmoCrmLeadUrl_(leadId) {
  const baseDomain = getAmoCrmStatus_().apiDomain.replace(/^https?:\/\//, '');
  return baseDomain && leadId ? 'https://' + baseDomain + '/leads/detail/' + leadId : '';
}

function salesAmoFieldMap_(customFields) {
  const result = {};
  (customFields || []).forEach((field) => {
    const name = salesNormalizeLabel_(field.field_name || field.name || field.field_code || field.code || '');
    if (!name || !Array.isArray(field.values)) return;
    result[name] = field.values.map((item) => {
      if (item === null || item === undefined) return '';
      if (typeof item === 'object') return item.value !== undefined ? item.value : JSON.stringify(item);
      return item;
    }).filter((value) => value !== '').join(', ');
  });
  return result;
}

/** Only the confirmed referral/cashback source, never arbitrary advertising labels. */
function salesAmoIsReferralSource_(source) {
  return salesNormalizeLabel_(source).replace(/э/g, 'е') === 'реккешбек';
}

/** The renamed native service owner excludes qualification only for cohorts from 15 November. */
function salesAmoIsReferralOwner_(lead, dictionaries) {
  const ownerId = String((lead && lead.responsible_user_id) || '').trim();
  const owner = (lead && lead.responsible_user_name)
    || (dictionaries && dictionaries.users && dictionaries.users[ownerId]) || '';
  if (ownerId !== '12800146' && salesNormalizeLabel_(owner) !== salesNormalizeLabel_('Отдел продаж')
    && !salesAmoIsReferralSource_(owner)) return false;
  return salesAmoCreatedDate_(lead || {}) >= '2026-11-15';
}

function salesAmoTrafficCounts_(normalized, leadFacts) {
  const counts = { leads: leadFacts ? 1 : 0, qualified: 0, omQualified: 0, omLeads: 0 };
  if (!normalized || normalized.exclude || normalized.isReferral) return counts;
  if (normalized.isOmQualified) {
    counts.omQualified = normalized.isQualified ? 1 : 0;
  } else {
    counts.qualified = normalized.isQualified ? 1 : 0;
  }
  return counts;
}

/** Lead traffic has its own eligibility; qualification exclusions do not reduce all leads. */
function salesAmoLeadFacts_(lead, dictionaries, config) {
  if (!lead) return null;
  const cached = lead.cachedNormalized || {};
  const pipeline = lead.pipeline_name || (dictionaries.pipelines || {})[String(lead.pipeline_id || '')] || cached.pipeline;
  const city = salesAmoCity_(pipeline);
  if (!city || salesNormalizeText_(pipeline).indexOf('сообщ') >= 0) return null;
  const ownerId = String(lead.responsible_user_id || '').trim();
  if (ownerId === '10549050' || ownerId === '12326414') return null;
  const stage = cached.stage || lead.status_name || (dictionaries.statuses || {})[String(lead.pipeline_id || '') + ':' + String(lead.status_id || '')] || '';
  if (salesAmoIsClosedLostChat_(stage, lead)) return null;

  const fields = salesAmoFieldMap_(lead.custom_fields_values || []);
  const createdDate = salesAmoCreatedDate_(lead, fields);
  if (!createdDate) return null;
  const manager = cached.manager
    || salesAmoField_(fields, ['отв-ный', 'отв ный', 'ответственный', 'ответственный менеджер'])
    || lead.responsible_user_name || (dictionaries.users || {})[ownerId] || ownerId || 'Без ответственного';
  const typeLabel = cached.typeLabel || salesAmoField_(fields, ['тип лида', 'тип обращения']);
  return {
    city: city, createdDate: createdDate, createdInMonth: salesDateInReportPeriod_(createdDate, config),
    manager: String(manager).trim(), leadType: cached.leadType || salesAmoLeadType_(typeLabel),
  };
}

function salesAmoAllLeadsComment_(comment) {
  const text = String(comment || 'amoCRM');
  return text.indexOf('[AMO_LEADS_ALL=1]') >= 0 ? text : text + ' [AMO_LEADS_ALL=1]';
}

function salesAmoUsesAllLeads_(row) {
  return row.metric === 'Лиды' && row.channel === 'Город' && (row.city === 'МСК' || row.city === 'СПБ')
    && String(row.comment || '').indexOf('[AMO_LEADS_ALL=1]') >= 0;
}

function salesAmoField_(fields, names) {
  for (let i = 0; i < names.length; i += 1) {
    const key = salesNormalizeLabel_(names[i]);
    if (fields[key] !== undefined && fields[key] !== null && String(fields[key]).trim()) return String(fields[key]).trim();
  }
  return '';
}

function salesAmoCity_(pipelineName) {
  const normalized = salesNormalizeText_(pipelineName);
  if (normalized.indexOf('мск аш') >= 0 || (normalized.indexOf('мск') >= 0 && normalized.indexOf('аш') >= 0)) return 'МСК';
  if (normalized.indexOf('спб аш') >= 0 || (normalized.indexOf('спб') >= 0 && normalized.indexOf('аш') >= 0)) return 'СПБ';
  return '';
}

function salesAmoLeadType_(value) {
  const normalized = salesNormalizeText_(value);
  return normalized.indexOf('звон') >= 0 ? 'call' : 'application';
}

function salesAmoDate_(customValue, unixValue) {
  const text = String(customValue || '').trim();
  const ru = text.match(/(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})/);
  if (ru) return ru[3] + '-' + ru[2].padStart(2, '0') + '-' + ru[1].padStart(2, '0');
  const iso = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (iso) return iso[1] + '-' + iso[2].padStart(2, '0') + '-' + iso[3].padStart(2, '0');
  const customTimestamp = Number(text);
  if (customTimestamp && Number.isFinite(customTimestamp)) {
    const millis = customTimestamp > 100000000000 ? customTimestamp : customTimestamp * 1000;
    return Utilities.formatDate(new Date(millis), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }
  const timestamp = Number(unixValue || 0);
  if (!timestamp) return '';
  return Utilities.formatDate(new Date(timestamp * 1000), Session.getScriptTimeZone(), 'yyyy-MM-dd');
}

function salesAmoIsWon_(stageName, statusId) {
  if (String(statusId || '').trim() === '142') return true;
  return salesNormalizeLabel_(stageName).indexOf(salesNormalizeLabel_('успешно реализовано')) >= 0;
}

function salesAmoSalesFacts_(lead, dictionaries, config) {
  if (!lead || String(lead.status_id || '').trim() !== '142') return null;
  const cached = lead.cachedNormalized || {};
  const pipeline = lead.pipeline_name || (dictionaries.pipelines || {})[String(lead.pipeline_id || '')] || cached.pipeline;
  const city = salesAmoCity_(pipeline);
  const closedDate = salesAmoDate_('', lead.closed_at);
  if (!city || !closedDate) return null;

  const fields = salesAmoFieldMap_(lead.custom_fields_values || []);
  const manager = cached.manager
    || salesAmoField_(fields, ['отв-ный', 'отв ный', 'ответственный', 'ответственный менеджер'])
    || lead.responsible_user_name
    || (dictionaries.users || {})[String(lead.responsible_user_id || '')]
    || String(lead.responsible_user_id || '').trim()
    || 'Без ответственного';
  const category = String(cached.category || salesAmoField_(fields, ['категория']));
  const isDoubleAB = category ? salesAmoIsDoubleAB_(category) : salesParseBoolean_(cached.isDoubleAB);
  return {
    city: city,
    manager: String(manager).trim(),
    closedDate: closedDate,
    closedInMonth: salesDateInReportPeriod_(closedDate, config),
    category: category,
    isDoubleAB: isDoubleAB,
    isAB: isDoubleAB,
    budget: Number(lead.price || cached.budget || salesAmoField_(fields, ['бюджет']) || 0) || 0,
    isVip: Boolean(cached.isVip) || salesNormalizeText_(salesAmoField_(fields, ['вип пакет', 'vip пакет'])) === 'да',
    isDistant: Boolean(cached.isDistant) || salesNormalizeText_(salesAmoField_(fields, ['формат'])) === 'онлайн',
  };
}

function salesAmoIsQualified_(stageName, lead) {
  // Native excluded owners never qualify for OP or OM, including successful deals.
  const ownerId = String((lead && (lead.responsible_user_id || lead.responsibleUserId)) || '').trim();
  if (ownerId === '10549050' || ownerId === '12326414') return false;
  const stage = salesNormalizeLabel_(stageName);
  if (!stage) return false;
  // Match "Целевые лиды (технический)" in the Dynamics amoCRM export.
  const excludedStages = [
    'Неразобранное', 'Звонки', 'Недозвоны', 'На проверку', 'В работе',
    'ЯГ ЛИДЫ', 'Обзвон', 'Отложенный спрос', 'Иностранные права',
  ];
  if (excludedStages.some((name) => stage === salesNormalizeLabel_(name))) return false;
  const statusId = String((lead && (lead.status_id || lead.statusId)) || '').trim();
  if (statusId === '143' || stage.indexOf(salesNormalizeLabel_('Закрыто и не реализовано')) === 0) {
    // Qualification eligibility is independent of the date-effective OP/OM split.
    if (salesAmoIsTargetDuplicate_(stageName, lead) || salesAmoIsRopTargetRefusal_(stageName, lead)) return true;
    const parenthetical = String(stageName || '').match(/\(([^)]*)\)/);
    const lossReasonName = parenthetical ? parenthetical[1] : salesAmoLossReasonName_(lead);
    if (String(lossReasonName || '').trim()) {
      return salesAmoQualifiedLossReasons_().some((reason) => salesNormalizeLabel_(lossReasonName) === salesNormalizeLabel_(reason));
    }
    // Older cache rows have only the CRM reason ID, not its name.
    const lossReasonId = String((lead && (lead.loss_reason_id || lead.lossReasonId)) || '').trim();
    return salesAmoQualifiedLossReasonIds_().indexOf(lossReasonId) >= 0;
  }
  return true;
}

function salesAmoIsTargetDuplicate_(stageName, lead) {
  const statusId = String((lead && (lead.status_id || lead.statusId)) || '').trim();
  const closedLost = statusId ? statusId === '143'
    : salesNormalizeLabel_(stageName).indexOf(salesNormalizeLabel_('Закрыто и не реализовано')) === 0;
  if (!closedLost) return false;
  const lossReasonId = String((lead && (lead.loss_reason_id || lead.lossReasonId)) || '').trim();
  // Target duplicates are qualified for marketing only, regardless of their current owner.
  if (lossReasonId) return lossReasonId === '23760226';
  const parenthetical = String(stageName || '').match(/\(([^)]*)\)/);
  const lossReasonName = parenthetical ? parenthetical[1] : salesAmoLossReasonName_(lead);
  return salesNormalizeLabel_(lossReasonName) === salesNormalizeLabel_('Дубль ЦЕЛЕВОЙ');
}

function salesAmoIsOmRefusal_(stageName, lead) {
  if (salesAmoIsTargetDuplicate_(stageName, lead)) return true;
  return salesAmoRopOmInCohort_(lead) && salesAmoIsRopTargetRefusal_(stageName, lead);
}

function salesAmoIsRopTargetRefusal_(stageName, lead) {
  const ownerId = String((lead && (lead.responsible_user_id || lead.responsibleUserId)) || '').trim();
  if (ownerId !== '10304986') return false;
  const statusId = String((lead && (lead.status_id || lead.statusId)) || '').trim();
  const closedLost = statusId ? statusId === '143'
    : salesNormalizeLabel_(stageName).indexOf(salesNormalizeLabel_('Закрыто и не реализовано')) === 0;
  if (!closedLost) return false;
  const lossReasonId = String((lead && (lead.loss_reason_id || lead.lossReasonId)) || '').trim();
  if (lossReasonId) return salesAmoQualifiedLossReasonIds_().indexOf(lossReasonId) >= 0;
  const parenthetical = String(stageName || '').match(/\(([^)]*)\)/);
  const lossReasonName = parenthetical ? parenthetical[1] : salesAmoLossReasonName_(lead);
  return ['Хотят именно офлайн класс', 'Не выходит на связь ЦЕЛЕВОЙ', 'Дорого',
    'Передумал учиться', 'Выбрали другую школу'].some((name) =>
    salesNormalizeLabel_(lossReasonName) === salesNormalizeLabel_(name));
}

function salesAmoLossReasonName_(lead) {
  const embedded = lead && lead._embedded ? lead._embedded.loss_reason : null;
  const reason = lead && lead.loss_reason ? lead.loss_reason : embedded;
  const named = Array.isArray(reason) ? reason[0] : reason;
  return String((named && named.name) || (lead && lead.lossReasonName) || '').trim();
}

function salesAmoIsOmOwner_(lead, dictionaries, fallbackManager) {
  const ownerId = String((lead && lead.responsible_user_id) || '').trim();
  if (ownerId === '10304986') return salesAmoRopOmInCohort_(lead);
  // A later rename to dismissed employees must not reclassify older Technical cohorts.
  if (ownerId === '13194846' && salesAmoCreatedDate_(lead || {}) < '2026-11-15') return true;
  const owner = (lead && lead.responsible_user_name)
    || (dictionaries && dictionaries.users && dictionaries.users[ownerId]);
  if (salesNormalizeText_(owner || fallbackManager) === 'технический') return true;
  // Legacy caches can lack the native ID; only a native name can identify ROP then.
  return !ownerId && salesNormalizeText_(owner) === 'роп' && salesAmoRopOmInCohort_(lead);
}

function salesAmoRopOmInCohort_(lead) {
  return salesAmoCreatedDate_(lead || {}) >= '2026-11-01';
}

function salesAmoQualifiedLossReasonIds_() {
  return [
    '13957954',
    '19999678',
    '3421768',
    '3421771',
    '3421777',
  ];
}

function salesAmoQualifiedLossReasons_() {
  return [
    'выбрали другую школу',
    'хотят именно офлайн класс',
    'практика',
    'дорого',
    'не выходит на связь целевой',
    'передумал учиться',
  ];
}

function salesAmoIsNotQualifiedYet_(stageName) {
  const stage = salesNormalizeLabel_(stageName);
  return [
    'на проверку',
    'звонки',
    'неразобранное',
    'отложенный спрос',
    'в работе',
    'недозвон',
  ].some((item) => stage.indexOf(salesNormalizeLabel_(item)) >= 0);
}

function salesAmoIsAB_(category) {
  return salesAmoIsDoubleAB_(category);
}

function salesAmoIsDoubleAB_(category) {
  const normalized = salesAmoCategoryKey_(category);
  return normalized === 'ab' || normalized === 'a+b';
}

function salesAmoDealCount_(normalized) {
  return normalized && normalized.isDoubleAB ? 2 : 1;
}

function salesAmoCategoryKey_(category) {
  return salesNormalizeLabel_(category)
    .replace(/а/g, 'a')
    .replace(/[бв]/g, 'b');
}

function salesReadLiveDepartmentData_(config, warnings) {
  const result = {
    planByManager: {},
    dynamicsByManager: {},
    daily: [],
    psByManager: {},
    specialByManager: {},
  };

  try {
    const planSpreadsheet = SpreadsheetApp.openById(config.planSpreadsheetId);
    const planSheet = planSpreadsheet.getSheetByName(config.planSheet);
    if (planSheet) {
      result.planByManager = salesParsePlanSheet_(salesReadDisplayRange_(planSheet, 'A1:Z20'));
    }
  } catch (error) {
    warnings.push('Не удалось прочитать живой план менеджеров: ' + salesErrorMessage_(error));
  }

  try {
    const dynamicsSpreadsheet = SpreadsheetApp.openById(config.dynamicsSpreadsheetId);
    const dynamicsSheet = dynamicsSpreadsheet.getSheetByName(config.dynamicsSheet);
    const dailySheet = dynamicsSpreadsheet.getSheetByName(config.dailySheet);
    const psSheet = dynamicsSpreadsheet.getSheetByName(config.psSheet);

    result.dynamicsByManager = salesReadDynamicsByManager_(dynamicsSheet, warnings);
    result.specialByManager = salesParseSpecialManagerTables_(dynamicsSheet);
    if (dailySheet) {
      result.daily = salesParseDailySheet_(salesReadDisplayRange_(dailySheet, 'A1:AF20'));
    }
    const managerNames = salesResolveManagerNames_(result.planByManager, result.dynamicsByManager, result.specialByManager, {}, config.managers);
    result.psByManager = salesParsePsSheet_(psSheet, config.monthKey, managerNames);
  } catch (error) {
    warnings.push('Не удалось прочитать живую таблицу отдела продаж: ' + salesErrorMessage_(error));
  }

  return result;
}

function salesHasUsableDynamics_(byManager) {
  if (!byManager) return false;
  return Object.keys(byManager).some((name) => {
    const row = byManager[name] || {};
    return salesNumber_(row['Обращения всего']) > 0
      || salesNumber_(row['Факт обращения']) > 0
      || salesNumber_(row['Факт Договоры']) > 0;
  });
}

function salesHasAnyObjectValues_(object) {
  if (!object) return false;
  return Object.keys(object).some((key) => Boolean(object[key]));
}

function salesErrorMessage_(error) {
  return error && error.message ? error.message : String(error || 'unknown error');
}

function salesReadDisplayRange_(sheet, range) {
  if (!sheet) return [];
  return sheet.getRange(range).getDisplayValues();
}

function salesReadDepartmentPlan_(config, warnings) {
  const result = {
    planByManager: {},
    managerNames: [],
    planLabel: '',
    sheetName: '',
  };

  try {
    const spreadsheet = SpreadsheetApp.openById(config.planSpreadsheetId);
    const sheet = salesFindDepartmentPlanSheet_(spreadsheet, config);
    if (!sheet) {
      warnings.push('План Дакоро: не найден лист месяца ' + config.monthLabel + '. Использован резервный список.');
      return result;
    }

    const rows = salesReadDisplayRange_(sheet, 'A1:AZ60');
    result.sheetName = sheet.getName();
    result.planByManager = salesParsePlanSheet_(rows);
    result.managerNames = salesExtractPlanManagerNames_(rows);
    result.planLabel = String((rows[0] && rows[0][0]) || ('Планы Дакоро ' + sheet.getName())).trim();

    if (!result.managerNames.length) {
      warnings.push('План Дакоро: на листе ' + sheet.getName() + ' не найдена строка "Менеджеры". Использован резервный список.');
    } else {
      warnings.push('План Дакоро: лист ' + sheet.getName() + ', менеджеров ' + result.managerNames.length + '.');
    }
  } catch (error) {
    warnings.push('План Дакоро не загрузился: ' + salesErrorMessage_(error));
  }

  return result;
}

function salesFindDepartmentPlanSheet_(spreadsheet, config) {
  if (!spreadsheet) return null;
  const sheets = spreadsheet.getSheets();
  const candidates = salesDepartmentPlanSheetCandidates_(config).map((name) => salesNormalizeLabel_(name));

  for (let i = 0; i < candidates.length; i += 1) {
    const candidate = candidates[i];
    if (!candidate) continue;
    const exact = sheets.find((sheet) => salesNormalizeLabel_(sheet.getName()) === candidate);
    if (exact) return exact;
  }

  const monthName = salesNormalizeLabel_(salesMonthName_(config.monthIndex));
  const yearText = String(config.monthYear || '');
  const loose = sheets.find((sheet) => {
    const normalized = salesNormalizeLabel_(sheet.getName());
    return normalized.indexOf(monthName) >= 0 && (!yearText || normalized.indexOf(yearText) >= 0 || normalized === monthName);
  });
  if (loose) return loose;

  return sheets.find((sheet) => salesNormalizeLabel_(sheet.getName()) === salesNormalizeLabel_(config.planSheet)) || null;
}

function salesDepartmentPlanSheetCandidates_(config) {
  const monthName = salesMonthName_(config.monthIndex);
  return salesUniqueText_([
    config.monthLabel,
    String(config.monthLabel || '').toLowerCase(),
    monthName,
    monthName.toLowerCase(),
    monthName + ' ' + config.monthYear,
    monthName.toLowerCase() + ' ' + config.monthYear,
    config.monthKey,
    config.planSheet,
  ]);
}

function salesMonthName_(monthIndex) {
  const names = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  return names[Number(monthIndex || 0)] || '';
}

function salesUniqueText_(values) {
  const result = [];
  values.forEach((value) => {
    const text = String(value || '').trim();
    if (!text) return;
    if (result.some((existing) => salesNormalizeLabel_(existing) === salesNormalizeLabel_(text))) return;
    result.push(text);
  });
  return result;
}

function salesStaticPlanByManager_() {
  const result = {};
  SALES_DEPARTMENT_CONFIG.managers.forEach((name, index) => {
    result[name] = SALES_DEPARTMENT_STATIC_MANAGER_PLANS[index] || salesEmptyPlan_();
  });
  return result;
}

function salesStaticPsByManager_() {
  const result = {};
  SALES_DEPARTMENT_CONFIG.managers.forEach((name) => {
    const shortName = name.split(' ').slice(0, 2).join(' ');
    result[name] = SALES_DEPARTMENT_STATIC_PS_METRICS[shortName] || {
      vipDeals: 0,
      distantDeals: 0,
      paidDeals: 0,
      orderCount: 0,
      revenue: 0,
      abDeals: 0,
    };
  });
  return result;
}

function salesReadStaticDynamicsByManager_() {
  const result = {};
  SALES_DEPARTMENT_CONFIG.dynamicsRanges.forEach((config) => {
    const values = salesParseStaticMatrix_(SALES_DEPARTMENT_STATIC_DYNAMICS_TEXT[config.range]);
    config.names.forEach((managerName, columnIndex) => {
      const metrics = result[managerName] || {};
      SALES_DEPARTMENT_CONFIG.dynamicsRowLabels.forEach((label, rowIndex) => {
        if (!label) return;
        metrics[label] = rowIndex === 0
          ? managerName
          : values[rowIndex - 1] && values[rowIndex - 1][columnIndex]
            ? values[rowIndex - 1][columnIndex]
            : '';
      });
      result[managerName] = metrics;
    });
  });
  return result;
}

function salesParseStaticMatrix_(text) {
  return String(text || '').split('\n').map((row) => row.split('\t'));
}

function salesReadDynamicsByManager_(sheet, warnings) {
  const result = {};
  if (!sheet) return result;
  try {
    const values = sheet.getRange('A1:AZ38').getDisplayValues();
    const ropRow = salesFindRow_(values, 'РОП');
    const managerRow = salesFindRow_(values, 'Менеджеры');
    const startColumn = ropRow.findIndex((value) => salesNormalizeText_(value).indexOf(salesNormalizeText_('Дакоро')) >= 0);
    if (startColumn < 0 || !managerRow.length) return result;

    let endColumn = ropRow.findIndex((value, index) => index > startColumn && Boolean(salesNormalizeText_(value)));
    if (endColumn < 0) endColumn = managerRow.length;

    for (let columnIndex = startColumn; columnIndex < endColumn; columnIndex += 1) {
      const managerName = String(managerRow[columnIndex] || '').trim();
      if (!managerName || salesNormalizeLabel_(managerName).indexOf(salesNormalizeLabel_('Итого')) >= 0) continue;
      const metrics = {};
      SALES_DEPARTMENT_CONFIG.dynamicsRowLabels.forEach((label) => {
        if (!label) return;
        const row = salesFindRow_(values, label);
        metrics[label] = row[columnIndex] || '';
      });
      metrics['Менеджеры'] = managerName;
      result[managerName] = metrics;
    }
  } catch (error) {
    warnings.push('Не прочитана динамика отдела продаж из живого листа.');
  }
  return result;
}

function salesParsePlanSheet_(rows) {
  const result = {};
  const managerRow = rows.find((row) => salesNormalizeLabel_(row[0]) === salesNormalizeLabel_('Менеджеры')) || [];
  const rowMap = {};
  rows.forEach((row) => {
    rowMap[salesNormalizeLabel_(row[0])] = row;
  });
  const managerNames = salesExtractPlanManagerNames_(rows);
  managerNames.forEach((name) => {
    const columnIndex = managerRow.findIndex((value) => salesManagerMatches_(value, name));
    const readPlan = (label) => salesNumber_((rowMap[salesNormalizeLabel_(label)] || [])[columnIndex]);
    result[name] = {
      planTraffic: readPlan('Обращения Общие'),
      planQualified: readPlan('Общие Квал'),
      planDeals: readPlan('Общий План Договоры'),
      planVip: readPlan('ВИП'),
      planDistant: readPlan('Дистанты'),
    };
  });
  return result;
}

function salesExtractPlanManagerNames_(rows) {
  const managerRow = rows.find((row) => salesNormalizeLabel_(row[0]) === salesNormalizeLabel_('Менеджеры')) || [];
  const names = managerRow
    .slice(1)
    .map((value) => String(value || '').trim())
    .filter((value) => value && salesNormalizeLabel_(value).indexOf(salesNormalizeLabel_('Итого')) < 0);
  return salesUniqueManagers_(names);
}

function salesParseSpecialManagerTables_(sheet) {
  const result = {};
  if (!sheet) return result;
  const headerRows = sheet.getRange('A1:AZ38').getDisplayValues();
  const rows = sheet.getRange('A60:W79').getDisplayValues();
  const managerRow = salesFindRow_(headerRows, 'Менеджеры');
  const managerNames = salesUniqueManagers_(SALES_DEPARTMENT_CONFIG.managers);

  salesApplySpecialSheetRowMetric_(rows, managerRow, managerNames, 0, 'vipDeals', result);
  salesApplySpecialSheetRowMetric_(rows, managerRow, managerNames, 1, 'distantDeals', result);
  return result;
}

function salesApplySpecialSheetRowMetric_(rows, managerRow, managerNames, labelOccurrence, field, result) {
  let seen = 0;
  const valueRow = rows.find((row) => {
    if (salesNormalizeLabel_(row[0]) !== salesNormalizeLabel_('Итого')) return false;
    const isTarget = seen === labelOccurrence;
    seen += 1;
    return isTarget;
  });
  if (!valueRow) return;

  managerNames.forEach((managerName) => {
    const columnIndex = managerRow.findIndex((value) => salesManagerMatches_(value, managerName));
    if (columnIndex < 0) return;
    const current = result[managerName] || {};
    current[field] = salesNumber_(valueRow[columnIndex]);
    result[managerName] = current;
  });
}

function salesApplySpecialRangeMetric_(headerRow, valueRows, labelRows, managerNames, valueStartRow, labelStartRow, valueLabel, field, result) {
  const labelIndex = labelRows.findIndex((row) => salesNormalizeLabel_(row[0]) === salesNormalizeLabel_(valueLabel));
  if (labelIndex < 0) return;

  const valueIndex = labelStartRow - valueStartRow + labelIndex;
  const valueRow = valueRows[valueIndex];
  if (!valueRow) return;

  managerNames.forEach((managerName) => {
    const columnIndex = headerRow.findIndex((value) => salesManagerMatches_(value, managerName));
    if (columnIndex < 0) return;
    const current = result[managerName] || {};
    current[field] = salesNumber_(valueRow[columnIndex]);
    result[managerName] = current;
  });
}

function salesApplySpecialTableMetric_(rows, managerNames, title, valueLabel, field, result) {
  const titleIndex = rows.findIndex((row) => row.some((cell) => salesNormalizeLabel_(cell) === salesNormalizeLabel_(title)));
  if (titleIndex < 0) return;

  const headerIndex = rows.findIndex((row, index) => (
    index > titleIndex
    && index <= titleIndex + 4
    && salesNormalizeLabel_(row[0]) === salesNormalizeLabel_('Менеджеры')
  ));
  if (headerIndex < 0) return;

  const valueIndex = rows.findIndex((row, index) => (
    index > headerIndex
    && index <= headerIndex + 8
    && salesNormalizeLabel_(row[0]) === salesNormalizeLabel_(valueLabel)
  ));
  if (valueIndex < 0) return;

  const headerRow = rows[headerIndex];
  const valueRow = rows[valueIndex];
  managerNames.forEach((managerName) => {
    const columnIndex = headerRow.findIndex((value) => salesManagerMatches_(value, managerName));
    if (columnIndex < 0) return;
    const current = result[managerName] || {};
    current[field] = salesNumber_(valueRow[columnIndex]);
    result[managerName] = current;
  });
}

function salesResolveManagerNames_(planByManager, dynamicsByManager, specialByManager, psByManager, fallbackNames) {
  const names = []
    .concat(Object.keys(planByManager || {}))
    .concat(Object.keys(dynamicsByManager || {}))
    .concat(Object.keys(specialByManager || {}))
    .concat(Object.keys(psByManager || {}))
    .concat(fallbackNames || []);
  return salesUniqueManagers_(names);
}

function salesUniqueManagers_(names) {
  const result = [];
  names.forEach((name) => {
    const trimmed = String(name || '').trim();
    if (!trimmed) return;
    if (result.some((existing) => salesManagerMatches_(existing, trimmed))) return;
    result.push(trimmed);
  });
  return result;
}

function salesGetManagerValue_(object, managerName) {
  if (!object) return null;
  if (object[managerName]) return object[managerName];
  const key = Object.keys(object).find((name) => salesManagerMatches_(name, managerName));
  return key ? object[key] : null;
}

function salesParseDailySheet_(rows) {
  const dateRow = salesFindRow_(rows, 'Дата');
  const weekdayRow = salesFindRow_(rows, 'День недели');
  const trafficMskRow = salesFindRow_(rows, 'Обращения МСК');
  const trafficSpbRow = salesFindRow_(rows, 'Обращения СПБ');
  const trafficTotalRow = salesFindRow_(rows, 'Итого Обращения');
  const dealsMskRow = salesFindRow_(rows, 'Договоры МСК');
  const dealsSpbRow = salesFindRow_(rows, 'Договоры СПБ');
  const dealsTotalRow = salesFindRow_(rows, 'Итого Договоры');
  if (!dateRow.length) return [];

  return dateRow.slice(1).map((label, offset) => {
    const column = offset + 1;
    const normalizedDate = salesParseDayLabel_(label);
    const mskTraffic = salesNumber_(trafficMskRow[column]);
    const spbTraffic = salesNumber_(trafficSpbRow[column]);
    const mskDeals = salesNumber_(dealsMskRow[column]);
    const spbDeals = salesNumber_(dealsSpbRow[column]);
    return {
      key: normalizedDate || SALES_DEPARTMENT_CONFIG.monthKey + '-' + String(column).padStart(2, '0'),
      label: label || String(column).padStart(2, '0'),
      weekday: weekdayRow[column] || '',
      totalTraffic: salesNumber_(trafficTotalRow[column]) || mskTraffic + spbTraffic,
      mskTraffic: mskTraffic,
      spbTraffic: spbTraffic,
      totalDeals: salesNumber_(dealsTotalRow[column]) || mskDeals + spbDeals,
      mskDeals: mskDeals,
      spbDeals: spbDeals,
    };
  }).filter((day) => day.label);
}

function salesParsePsSheet_(sheet, monthKey, managerNames) {
  const result = {};
  if (!sheet) return result;
  const lastRow = Math.min(Math.max(sheet.getLastRow(), 1), 1500);
  if (lastRow < 2) return result;
  const rows = sheet.getRange(2, 16, lastRow - 1, 27).getDisplayValues();
  rows.forEach((row) => {
    const abFlag = row[0];
    const manager = row[7];
    const createdAt = row[10];
    const paymentDate = row[11];
    const price = salesNumber_(row[14]);
    const rowText = row.filter(Boolean).join(' ');
    const tariff = String(row[21] || '') + ' ' + String(row[22] || '') + ' ' + rowText;
    const distant = String(row[23] || '') + ' ' + rowText;
    const count = salesNumber_(row[24]) || 1;
    const contract = row[26];
    const managerName = (managerNames || SALES_DEPARTMENT_CONFIG.managers).find((name) => salesManagerMatches_(manager, name));

    if (!managerName || !salesIsDateInMonth_(createdAt, monthKey) || !salesHasContract_(contract)) return;

    const item = result[managerName] || {
      vipDeals: 0,
      distantDeals: 0,
      paidDeals: 0,
      orderCount: 0,
      revenue: 0,
      abDeals: 0,
    };
    item.orderCount += count;
    item.revenue += price;
    if (salesIsTruthy_(abFlag)) item.abDeals += count;
    if (salesIsVipTariff_(tariff)) item.vipDeals += count;
    if (salesIsDistantDeal_(distant)) item.distantDeals += count;
    if (paymentDate && paymentDate !== '-' && paymentDate !== '—') item.paidDeals += count;
    result[managerName] = item;
  });
  return result;
}

function salesBuildTotals_(managers) {
  const vipDeals = salesSumNullable_(managers, (manager) => manager.vipDeals);
  const distantDeals = salesSumNullable_(managers, (manager) => manager.distantDeals);
  const paidDeals = salesSumNullable_(managers, (manager) => manager.paidDeals);
  const orderCount = salesSumNullable_(managers, (manager) => manager.orderCount);
  const revenue = salesSumNullable_(managers, (manager) => manager.revenue);
  const factDeals = salesSum_(managers, (manager) => manager.factDeals);
  const manualActualDeals = salesSum_(managers, (manager) => manager.manualActualDeals || 0);
  const manualRecommendedDeals = salesSum_(managers, (manager) => manager.manualRecommendedDeals || 0);
  const planFactDeals = salesSum_(managers, (manager) => manager.planFactDeals || manager.factDeals);
  const totalTraffic = salesSum_(managers, (manager) => manager.totalTraffic);
  const factQualified = salesSum_(managers, (manager) => manager.factQualified);
  const planDeals = salesSum_(managers, (manager) => manager.planDeals);
  const forecastDeals = salesSum_(managers, (manager) => manager.forecastDeals);
  const forecastQualified = salesSum_(managers, (manager) => manager.forecastQualified);

  return {
    planTraffic: salesSum_(managers, (manager) => manager.planTraffic),
    planQualified: salesSum_(managers, (manager) => manager.planQualified),
    planDeals: planDeals,
    planVip: salesSum_(managers, (manager) => manager.planVip),
    planDistant: salesSum_(managers, (manager) => manager.planDistant),
    totalTraffic: totalTraffic,
    factQualified: factQualified,
    forecastQualified: forecastQualified,
    factDeals: factDeals,
    manualActualDeals: manualActualDeals,
    manualRecommendedDeals: manualRecommendedDeals,
    planFactDeals: planFactDeals,
    forecastDeals: forecastDeals,
    forecastAbDeals: salesSum_(managers, (manager) => manager.forecastAbDeals || 0),
    forecastVipDeals: salesSum_(managers, (manager) => manager.forecastVipDeals || 0),
    forecastDistantDeals: salesSum_(managers, (manager) => manager.forecastDistantDeals || 0),
    forecastConversionToDeals: salesPercent_(forecastDeals, forecastQualified),
    abDeals: salesSum_(managers, (manager) => manager.abDeals),
    vipDeals: vipDeals,
    distantDeals: distantDeals,
    paidDeals: paidDeals,
    orderCount: orderCount,
    revenue: revenue,
    avgCheck: revenue !== null && orderCount ? revenue / orderCount : null,
    conversionToQualified: salesPercent_(factQualified, totalTraffic),
    conversionToDeals: salesPercent_(factDeals, factQualified),
    dealPlanCompletion: Math.round(salesPercent_(planFactDeals, planDeals) || 0),
    linearDealsForecast: salesSum_(managers, (manager) => manager.linearDealsForecast),
  };
}

function salesReadManualDeals_(config, warnings) {
  const result = {
    byManager: {},
    byDate: {},
    byManagerDate: {},
    actualByManager: {},
    actualByDate: {},
    actualByManagerDate: {},
  };
  try {
    readObjects_(CONFIG.sheets.salesManualDeals)
      .filter((row) => config.periodMode === 'all' || normalizeMonthKey_(row.monthKey) === config.monthKey)
      .forEach((row) => {
        const manager = salesNormalizeManagerName_(row.manager || '');
        if (!manager) return;
        const dateKey = salesNormalizeDateKey_(row.date || '');
        if (dateKey && !salesDateInReportPeriod_(dateKey, config)) return;
        const deals = salesNumber_(row.deals);
        const kind = String(row.kind || row.type || '').trim().toLowerCase();
        const isActual = kind === 'actual' || kind === 'fact' || kind === 'sale' || kind === 'sales';
        const managerMap = isActual ? result.actualByManager : result.byManager;
        const dateMap = isActual ? result.actualByDate : result.byDate;
        const managerDateMap = isActual ? result.actualByManagerDate : result.byManagerDate;
        managerMap[manager] = (managerMap[manager] || 0) + deals;
        if (dateKey) dateMap[dateKey] = (dateMap[dateKey] || 0) + deals;
        if (dateKey) {
          const managerDateKey = manager + '|' + dateKey;
          managerDateMap[managerDateKey] = (managerDateMap[managerDateKey] || 0) + deals;
        }
      });
  } catch (error) {
    if (warnings) warnings.push('Sales_Manual_Deals: ручные реки не загрузились: ' + salesErrorMessage_(error));
  }
  return result;
}

function salesReadManualDealsByManager_(config, warnings) {
  return salesReadManualDeals_(config, warnings).byManager;
}

function salesReadManagerSources_(config, warnings) {
  const result = {};
  try {
    const ss = SpreadsheetApp.openById(CONFIG.salesManagerSourcesSpreadsheetId);
    const settingsSheet = ss.getSheetByName('RS_Настройки') || ss.getSheetByName('RS_\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438');
    if (settingsSheet && config.periodStart && config.periodEnd) {
      settingsSheet.getRange('B11').setValue(config.periodStart);
      settingsSheet.getRange('B12').setValue(config.periodEnd);
      SpreadsheetApp.flush();
    }

    const reportSheet = ss.getSheetByName('\u043e\u0442\u0447\u0435\u0442') || ss.getSheetByName('report');
    if (!reportSheet || reportSheet.getLastRow() < 2) return result;
    const values = reportSheet.getDataRange().getDisplayValues();
    const headerIndex = values.findIndex((row) => row.some((cell) => salesSourceHeaderKind_(cell)));
    if (headerIndex < 0) return result;
    const headers = values[headerIndex].map((cell) => salesSourceHeaderKind_(cell));
    const managerIndex = headers.indexOf('manager');
    const sourceIndex = headers.indexOf('source');
    if (managerIndex < 0 || sourceIndex < 0) return result;
    const leadsIndex = headers.indexOf('leads');
    const qualifiedIndex = headers.indexOf('qualified');
    const salesIndex = headers.indexOf('sales');
    const revenueIndex = headers.indexOf('revenue');

    values.slice(headerIndex + 1).forEach((row) => {
      const rawManager = salesNormalizeManagerName_(row[managerIndex] || '');
      const manager = salesCanonicalManagerName_(rawManager, config.managers || []) || rawManager;
      const source = String(row[sourceIndex] || '').trim();
      if (!manager || !source) return;
      const items = result[manager] || [];
      const current = items.find((item) => salesNormalizeText_(item.source) === salesNormalizeText_(source));
      const target = current || {
        source: source,
        leads: 0,
        qualified: 0,
        sales: 0,
        revenue: 0,
      };
      if (leadsIndex >= 0) target.leads += salesNumber_(row[leadsIndex]);
      if (qualifiedIndex >= 0) target.qualified += salesNumber_(row[qualifiedIndex]);
      if (salesIndex >= 0) target.sales += salesNumber_(row[salesIndex]);
      if (revenueIndex >= 0) target.revenue += salesNumber_(row[revenueIndex]);
      if (!current) items.push(target);
      result[manager] = items;
    });

    Object.keys(result).forEach((manager) => {
      result[manager] = result[manager]
        .filter((item) => item.leads || item.qualified || item.sales || item.revenue)
        .sort((a, b) => (b.qualified + b.sales * 3 + b.leads * 0.1) - (a.qualified + a.sales * 3 + a.leads * 0.1));
    });
  } catch (error) {
    if (warnings) warnings.push('Источники менеджеров не загрузились: ' + salesErrorMessage_(error));
  }
  return result;
}

function salesSourceHeaderKind_(value) {
  const text = salesNormalizeText_(value);
  if (!text) return '';
  if (text.indexOf('\u043c\u0435\u043d\u0435\u0434\u0436') >= 0 || text.indexOf('manager') >= 0) return 'manager';
  if (text.indexOf('\u0438\u0441\u0442\u043e\u0447') >= 0 || text.indexOf('source') >= 0) return 'source';
  if (text.indexOf('\u043b\u0438\u0434') >= 0 || text.indexOf('\u0437\u0430\u044f\u0432') >= 0 || text === 'leads') return 'leads';
  if (text.indexOf('\u043a\u0432\u0430\u043b') >= 0 || text.indexOf('ql') >= 0 || text.indexOf('qualified') >= 0) return 'qualified';
  if (text.indexOf('\u043f\u0440\u043e\u0434\u0430\u0436') >= 0 || text.indexOf('sales') >= 0) return 'sales';
  if (text.indexOf('\u0432\u044b\u0440\u0443\u0447') >= 0 || text.indexOf('revenue') >= 0) return 'revenue';
  return '';
}

function salesApplyManualDealsToDaily_(daily, manualByDate, manualActualByDate) {
  const map = manualByDate || {};
  const actualMap = manualActualByDate || {};
  return (daily || []).map((day) => {
    const manualRecommendedDeals = salesNumber_(map[day.key]);
    const manualActualDeals = salesNumber_(actualMap[day.key]);
    const totalDeals = salesNumber_(day.totalDeals) + manualActualDeals;
    return Object.assign({}, day, {
      totalDeals: totalDeals,
      manualActualDeals: manualActualDeals,
      manualRecommendedDeals: manualRecommendedDeals,
      planFactDeals: totalDeals + manualRecommendedDeals,
    });
  });
}

function upsertSalesManualDeals_(payload) {
  ensureServiceSheets_();
  const records = (payload.records || []).map((record) => {
    const monthKey = normalizeMonthKey_(record.monthKey);
    const manager = salesNormalizeManagerName_(record.manager || '');
    const city = String(record.city || '').trim();
    const date = salesNormalizeDateKey_(record.date || payload.date || new Date());
    const rawKind = String(record.kind || record.type || '').trim().toLowerCase();
    const kind = rawKind === 'actual' || rawKind === 'fact' || rawKind === 'sale' || rawKind === 'sales'
      ? 'actual'
      : 'recommended';
    const deals = kind === 'actual'
      ? Math.round(salesNumber_(record.deals))
      : Math.max(0, Math.round(salesNumber_(record.deals)));
    return {
      id: record.id || [monthKey, date || 'month', manager || 'team', city || 'all', kind].join('|'),
      monthKey: monthKey,
      date: date || stringifyDate_(new Date()),
      manager: manager,
      city: city,
      kind: kind,
      deals: deals,
      comment: record.comment || '',
      updatedAt: new Date(),
    };
  }).filter((record) => record.monthKey && record.manager);

  return records.length
    ? upsertRowsById_(CONFIG.sheets.salesManualDeals, HEADERS.Sales_Manual_Deals, records, salesManualDealRow_)
    : { updated: 0 };
}

function salesManualDealRow_(record) {
  return HEADERS.Sales_Manual_Deals.map((header) => record[header] || '');
}

function salesFindRow_(rows, label) {
  return rows.find((row) => salesNormalizeLabel_(row[0]) === salesNormalizeLabel_(label)) || [];
}

function salesNumber_(value) {
  if (typeof value === 'number') return isFinite(value) ? value : 0;
  if (typeof value === 'boolean') return value ? 1 : 0;
  const cleaned = String(value || '')
    .replace(/\s/g, '')
    .replace('%', '')
    .replace('₽', '')
    .replace(',', '.')
    .replace(/[^\d.-]/g, '');
  const parsed = Number(cleaned);
  return isFinite(parsed) ? parsed : 0;
}

function salesNullablePercent_(value) {
  if (!value || String(value).indexOf('#') >= 0) return null;
  return salesNumber_(value);
}

function salesPercent_(numerator, denominator) {
  if (!denominator) return null;
  return (numerator / denominator) * 100;
}

function salesLinearForecast_(fact, passedDays, totalDays) {
  if (!passedDays || !totalDays) return fact;
  return Math.round((fact / passedDays) * totalDays);
}

function salesCoefficientForecast_(fact, config, latestActualDate, metric) {
  const daysInMonth = new Date(config.monthYear, config.monthIndex + 1, 0).getDate();
  const latestKey = String(latestActualDate || '').slice(0, 10);
  let passedWeight = 0;
  let totalWeight = 0;
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateIso = Utilities.formatDate(new Date(config.monthYear, config.monthIndex, day), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    const weight = salesAverageCoefficientForMetric_(metric, dateIso);
    totalWeight += weight;
    if (!latestKey || dateIso <= latestKey) {
      passedWeight += weight;
    }
  }
  if (!passedWeight || !totalWeight) return fact;
  return Math.round((fact / passedWeight) * totalWeight);
}

function salesAverageCoefficientForMetric_(metric, dateIso) {
  const coefficients = defaultForecastCoefficients_();
  const normalizedMetric = salesNormalizeForecastMetric_(metric);
  const msk = coefficientForCityMetric_('МСК', normalizedMetric, dateIso, coefficients);
  const spb = coefficientForCityMetric_('СПБ', normalizedMetric, dateIso, coefficients);
  return (Number(msk || 0) + Number(spb || 0)) / 2 || 1;
}

function salesNormalizeForecastMetric_(metric) {
  const text = String(metric || '').toLowerCase();
  if (text === 'продажи' || text.indexOf('прод') >= 0) return 'Продажи';
  if (text === 'квалы' || text.indexOf('квал') >= 0) return 'Квалы';
  if (text === 'лиды' || text.indexOf('лид') >= 0) return 'Лиды';
  if (FORECAST_METRICS.indexOf(metric) >= 0) return metric;
  return 'Лиды';
}

function salesSum_(items, getValue) {
  return items.reduce((total, item) => total + Number(getValue(item) || 0), 0);
}

function salesSumNullable_(items, getValue) {
  let hasValue = false;
  const value = items.reduce((total, item) => {
    const next = getValue(item);
    if (next === null || next === undefined) return total;
    hasValue = true;
    return total + Number(next || 0);
  }, 0);
  return hasValue ? value : null;
}

function salesEmptyPlan_() {
  return {
    planTraffic: 0,
    planQualified: 0,
    planDeals: 0,
    planVip: 0,
    planDistant: 0,
  };
}

function salesParseDayLabel_(label) {
  const match = String(label || '').match(/^(\d{1,2})\.(\d{1,2})/);
  if (!match) return null;
  return SALES_DEPARTMENT_CONFIG.monthYear + '-' + match[2].padStart(2, '0') + '-' + match[1].padStart(2, '0');
}

function salesCurrentMonthDateKey_(config) {
  const timezone = Session.getScriptTimeZone();
  const today = new Date();
  const todayMonth = Utilities.formatDate(today, timezone, 'yyyy-MM');
  if (todayMonth === config.monthKey) {
    return Utilities.formatDate(today, timezone, 'yyyy-MM-dd');
  }
  if (todayMonth > config.monthKey) {
    const lastDay = new Date(config.monthYear, config.monthIndex + 1, 0).getDate();
    return config.monthKey + '-' + String(lastDay).padStart(2, '0');
  }
  return null;
}

function salesLatestActualDate_(days) {
  const activeDays = days.filter((day) => day.totalTraffic > 0 || day.totalDeals > 0);
  return activeDays.length ? activeDays[activeDays.length - 1].key : null;
}

function salesCountWorkingDaysInMonth_(year, zeroBasedMonth) {
  const daysInMonth = new Date(year, zeroBasedMonth + 1, 0).getDate();
  let count = 0;
  for (let day = 1; day <= daysInMonth; day += 1) {
    if (salesIsWorkingDay_(new Date(year, zeroBasedMonth, day))) count += 1;
  }
  return count;
}

function salesCountWorkingDaysUntil_(year, zeroBasedMonth, isoDate) {
  const dayLimit = Number(String(isoDate).slice(8, 10)) || 1;
  let count = 0;
  for (let day = 1; day <= dayLimit; day += 1) {
    if (salesIsWorkingDay_(new Date(year, zeroBasedMonth, day))) count += 1;
  }
  return count;
}

function salesIsWorkingDay_(date) {
  const day = date.getDay();
  return day !== 0 && day !== 6;
}

function salesIsDateInMonth_(value, expectedMonthKey) {
  const match = String(value || '').match(/(\d{2})\.(\d{2})\.(\d{4})/);
  if (!match) return false;
  return match[3] + '-' + match[2] === expectedMonthKey;
}

function salesNormalizeDateKey_(value) {
  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }
  const raw = String(value || '').trim();
  if (!raw) return '';
  const isoMatch = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) return isoMatch[1] + '-' + isoMatch[2] + '-' + isoMatch[3];
  const ruMatch = raw.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/);
  if (ruMatch) return ruMatch[3] + '-' + ruMatch[2].padStart(2, '0') + '-' + ruMatch[1].padStart(2, '0');
  const parsed = new Date(raw);
  return isNaN(parsed.getTime()) ? raw.slice(0, 10) : Utilities.formatDate(parsed, Session.getScriptTimeZone(), 'yyyy-MM-dd');
}

function salesDateInReportPeriod_(value, config) {
  const dateKey = salesNormalizeDateKey_(value);
  if (!dateKey) return false;
  if (config && config.periodMode === 'all') return true;
  const start = config && config.periodStart ? config.periodStart : (config.monthKey + '-01');
  const end = config && config.periodEnd ? config.periodEnd : (config.monthKey + '-31');
  return dateKey >= start && dateKey <= end;
}

function salesHasContract_(value) {
  const normalized = salesNormalizeText_(value);
  return Boolean(normalized) && normalized.indexOf('договор') >= 0 && normalized.indexOf('нет') < 0;
}

function salesIsTruthy_(value) {
  const normalized = salesNormalizeText_(value);
  return normalized === 'true' || normalized === 'истина' || normalized === 'да' || normalized === '1' || normalized === '+';
}

function salesIsVipTariff_(value) {
  const normalized = salesNormalizeText_(value);
  return normalized.indexOf('вип') >= 0 || normalized.indexOf('vip') >= 0 || normalized.indexOf('расшир') >= 0;
}

function salesIsDistantDeal_(value) {
  const normalized = salesNormalizeText_(value);
  return salesIsTruthy_(value) || normalized.indexOf('дист') >= 0 || normalized.indexOf('онлайн') >= 0 || normalized.indexOf('online') >= 0;
}

function salesNormalizeManagerName_(value) {
  const raw = String(value || '').trim();
  return salesCanonicalManagerName_(raw, SALES_DEPARTMENT_CONFIG.managers) || raw;
}

function salesManagerMatches_(candidate, manager) {
  const normalizedCandidate = salesNormalizePerson_(candidate);
  const normalizedManager = salesNormalizePerson_(manager);
  if (!normalizedCandidate || !normalizedManager) return false;
  return normalizedCandidate.indexOf(normalizedManager) >= 0 || normalizedManager.indexOf(normalizedCandidate) >= 0;
}

function salesCanonicalManagerName_(manager, allowedManagers) {
  const names = salesUniqueManagers_(allowedManagers || []);
  if (!names.length) return String(manager || '').trim();
  return names.find((name) => salesManagerMatches_(manager, name)) || '';
}

function salesNormalizeLabel_(value) {
  return salesNormalizeText_(value).replace(/[^a-zа-я0-9%+]+/g, '');
}

function salesNormalizePerson_(value) {
  return salesNormalizeText_(value).replace(/[^a-zа-я]+/g, '');
}

function salesNormalizeText_(value) {
  return String(value || '').trim().toLowerCase().replace(/ё/g, 'е');
}

function upsertBrandPerformance_(payload) {
  const records = Array.isArray(payload.records) ? payload.records : (Array.isArray(payload.rows) ? payload.rows : []);
  return upsertRowsById_(CONFIG.sheets.brandPerformance, HEADERS.Brand_Performance_Weekly, records, brandPerformanceRow_);
}

function upsertBrandBranches_(payload) {
  const records = Array.isArray(payload.records) ? payload.records : (Array.isArray(payload.rows) ? payload.rows : []);
  return upsertRowsById_(CONFIG.sheets.brandBranches, HEADERS.Brand_Branches_Weekly, records, brandBranchRow_);
}

function getRoistatSyncStatus_() {
  const properties = PropertiesService.getScriptProperties();
  const logs = readObjects_(CONFIG.sheets.roistatSyncLog)
    .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
    .slice(0, 20);

  return {
    projectId: properties.getProperty(CONFIG.roistatProjectProperty) || CONFIG.roistatDefaultProjectId,
    hasApiKey: Boolean(properties.getProperty(CONFIG.roistatApiKeyProperty)),
    logs: logs,
  };
}

function getRoistatFields_() {
  return readObjects_(CONFIG.sheets.roistatFields);
}

function getYandexMetrikaSyncStatus_() {
  const properties = PropertiesService.getScriptProperties();
  const logs = readObjects_(CONFIG.sheets.roistatSyncLog)
    .filter((row) => String(row.kind || '') === 'metrika')
    .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
    .slice(0, 10);

  return {
    counterId: properties.getProperty(CONFIG.yandexMetrikaCounterIdProperty) || '',
    hasToken: Boolean(properties.getProperty(CONFIG.yandexMetrikaTokenProperty)),
    hasGoalId: Boolean(properties.getProperty(CONFIG.yandexMetrikaGoalIdProperty)),
    logs: logs,
  };
}

function getMetrikaBrandSources_() {
  return readObjects_(CONFIG.sheets.metrikaDaily).map(normalizeMetrikaRecordForClient_);
}

function syncYandexMetrikaBrandSources_(payload) {
  const range = normalizeRoistatDateRange_(payload);
  const dates = eachDateInRange_(range.fromDate, range.toDate);

  if (dates.length > 62) {
    throw new Error('Метрика: выберите период до 62 дней за один импорт, чтобы не упереться в лимиты Apps Script.');
  }

  try {
    const warnings = [];
    const response = fetchYandexMetrikaStats_(range, warnings);
    const rawRows = extractYandexMetrikaRows_(response);
    const records = aggregateYandexMetrikaRows_(rawRows, warnings);
    const writeResult = replaceMetrikaRowsForRange_(records, range);
    const result = {
      kind: 'metrika',
      fromDate: range.fromDate,
      toDate: range.toDate,
      status: warnings.length || writeResult.skippedRows ? 'warning' : 'success',
      message: metrikaResultMessage_(writeResult.updated, writeResult.skippedRows, warnings),
      sourceRows: writeResult.updated,
      brandRows: 0,
      skippedRows: writeResult.skippedRows,
      updatedAt: new Date(),
    };
    logRoistatSync_(result);
    return result;
  } catch (error) {
    const result = {
      kind: 'metrika',
      fromDate: range.fromDate,
      toDate: range.toDate,
      status: 'error',
      message: yandexMetrikaUserError_(error),
      sourceRows: 0,
      brandRows: 0,
      skippedRows: 0,
      updatedAt: new Date(),
    };
    logRoistatSync_(result);
    throw new Error(result.message);
  }
}

function fetchYandexMetrikaStats_(range, warnings) {
  const properties = PropertiesService.getScriptProperties();
  const goalId = String(properties.getProperty(CONFIG.yandexMetrikaGoalIdProperty) || '').trim();
  const attribution = String(properties.getProperty(CONFIG.yandexMetrikaAttributionProperty) || 'lastsign').trim() || 'lastsign';
  const customDimensions = String(properties.getProperty('YANDEX_METRIKA_DIMENSIONS') || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  const customMetrics = String(properties.getProperty('YANDEX_METRIKA_METRICS') || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const baseMetrics = customMetrics.length
    ? customMetrics
    : ['ym:s:visits', 'ym:s:users', 'ym:s:pageviews', 'ym:s:bounceRate', 'ym:s:avgVisitDurationSeconds'];
  const metricsWithGoals = goalId
    ? baseMetrics.concat(['ym:s:goal' + goalId + 'visits', 'ym:s:goal' + goalId + 'conversionRate'])
    : baseMetrics;
  const metricSets = uniqueJson_([metricsWithGoals, baseMetrics].filter((metrics) => metrics.length));

  const detailedAttributionDimensions = [
    'ym:s:date',
    'ym:s:startURL',
    'ym:s:' + attribution + 'TrafficSource',
    'ym:s:' + attribution + 'UTMSource',
  ];
  const dimensionsSets = uniqueJson_(
    (customDimensions.length ? [customDimensions] : [])
      .concat([
        detailedAttributionDimensions,
        ['ym:s:date', 'ym:s:startURL', 'ym:s:lastTrafficSource', 'ym:s:lastUTMSource'],
        ['ym:s:date', 'ym:s:startURL'],
        ['ym:s:date'],
      ]),
  );

  const errors = [];
  for (let dimensionIndex = 0; dimensionIndex < dimensionsSets.length; dimensionIndex += 1) {
    for (let metricIndex = 0; metricIndex < metricSets.length; metricIndex += 1) {
      const dimensions = dimensionsSets[dimensionIndex];
      const metrics = metricSets[metricIndex];
      try {
        const response = fetchYandexMetrikaEndpoint_({
          ids: properties.getProperty(CONFIG.yandexMetrikaCounterIdProperty),
          date1: range.fromDate,
          date2: range.toDate,
          dimensions: dimensions.join(','),
          metrics: metrics.join(','),
          limit: 100000,
          accuracy: 'full',
          include_undefined: 'true',
          lang: 'ru',
        });
        if (dimensionIndex > 0 || metricIndex > 0) {
          warnings.push('Метрика приняла упрощенный запрос: dimensions=' + dimensions.join(', ') + '; metrics=' + metrics.join(', ') + '.');
        }
        return response;
      } catch (error) {
        errors.push(yandexMetrikaUserError_(error));
      }
    }
  }

  throw new Error(unique_(errors).slice(0, 3).join(' | '));
}

function fetchYandexMetrikaEndpoint_(params) {
  const properties = PropertiesService.getScriptProperties();
  const token = properties.getProperty(CONFIG.yandexMetrikaTokenProperty);
  const counterId = params.ids || properties.getProperty(CONFIG.yandexMetrikaCounterIdProperty);

  if (!counterId) {
    throw new Error('Не задан YANDEX_METRIKA_COUNTER_ID в Script Properties.');
  }
  if (!token) {
    throw new Error('Не задан YANDEX_METRIKA_TOKEN в Script Properties.');
  }

  const cleanedParams = Object.assign({}, params, { ids: counterId });
  const query = Object.keys(cleanedParams)
    .filter((key) => cleanedParams[key] !== undefined && cleanedParams[key] !== null && cleanedParams[key] !== '')
    .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(cleanedParams[key]))
    .join('&');
  const response = UrlFetchApp.fetch('https://api-metrika.yandex.net/stat/v1/data?' + query, {
    method: 'get',
    headers: {
      Authorization: 'OAuth ' + token,
    },
    muteHttpExceptions: true,
  });
  const status = response.getResponseCode();
  const text = response.getContentText();
  let parsed = null;
  try {
    parsed = JSON.parse(text);
  } catch (ignore) {
    parsed = null;
  }

  if (status < 200 || status >= 300) {
    throw new Error('Yandex Metrika HTTP ' + status + ': ' + sanitizeRoistatText_(text));
  }
  if (!parsed || parsed.errors || parsed.error) {
    throw new Error('Yandex Metrika error: ' + sanitizeRoistatText_(JSON.stringify(parsed && (parsed.errors || parsed.error || parsed))));
  }
  return parsed;
}

function extractYandexMetrikaRows_(response) {
  const query = response && response.query ? response.query : {};
  const queryDimensions = metrikaList_(query.dimensions).map(metrikaDescriptorName_);
  const queryMetrics = metrikaList_(query.metrics).map(metrikaDescriptorName_);
  const data = response && Array.isArray(response.data) ? response.data : [];

  return data.map((item) => {
    const dimensions = {};
    const metrics = {};
    (item.dimensions || []).forEach((dimension, index) => {
      const key = queryDimensions[index] || 'dimension_' + index;
      dimensions[key] = metrikaDimensionValue_(dimension);
    });
    (item.metrics || []).forEach((metric, index) => {
      const key = queryMetrics[index] || 'metric_' + index;
      metrics[key] = Number(metric || 0);
    });
    return {
      dimensions: dimensions,
      metrics: metrics,
    };
  });
}

function aggregateYandexMetrikaRows_(rawRows, warnings) {
  const aggregated = {};
  let skippedRows = 0;

  rawRows.forEach((row) => {
    const date = normalizeRoistatDate_(metrikaDimensionBySuffix_(row, ':date'));
    if (!date) {
      skippedRows += 1;
      return;
    }

    const startUrl = metrikaDimensionBySuffix_(row, ':starturl');
    const trafficSource = metrikaDimensionBySuffix_(row, 'trafficsource');
    const utmSource = metrikaDimensionBySuffix_(row, 'utmsource');
    const domain = normalizeRoistatDomain_(metrikaDomainFromUrl_(startUrl));
    const city = normalizeRoistatCity_([startUrl, domain, trafficSource, utmSource].join(' ')) || 'Все';
    const brand = canonicalRoistatBrand_(domain, startUrl) || 'Без бренда';
    const source = canonicalMetrikaSource_(trafficSource, utmSource, startUrl);
    const key = [date, city, brand, domain, source].join('|');

    if (!aggregated[key]) {
      aggregated[key] = {
        id: 'metrika-' + date + '-' + citySlug_(city) + '-' + slug_(brand) + '-' + slug_(source) + '-' + slug_(domain),
        date: date,
        monthKey: String(date).slice(0, 7),
        city: city,
        brand: brand,
        domain: domain,
        source: source,
        trafficSource: trafficSource,
        utmSource: utmSource,
        visits: 0,
        users: 0,
        pageviews: 0,
        bounceWeighted: 0,
        durationWeighted: 0,
        goalVisits: 0,
        goalRateWeighted: 0,
      };
    }

    const visits = Math.max(0, metrikaMetricBySuffix_(row, 'visits'));
    const users = Math.max(0, metrikaMetricBySuffix_(row, 'users'));
    const pageviews = Math.max(0, metrikaMetricBySuffix_(row, 'pageviews'));
    const bounceRate = Math.max(0, metrikaMetricBySuffix_(row, 'bouncerate'));
    const avgVisitDuration = Math.max(0, metrikaMetricBySuffix_(row, 'avgvisitdurationseconds'));
    const goalVisits = Math.max(0, metrikaGoalVisits_(row));
    const goalRate = Math.max(0, metrikaGoalRate_(row));

    aggregated[key].visits += visits;
    aggregated[key].users += users;
    aggregated[key].pageviews += pageviews;
    aggregated[key].goalVisits += goalVisits;
    aggregated[key].bounceWeighted += bounceRate * visits;
    aggregated[key].durationWeighted += avgVisitDuration * visits;
    aggregated[key].goalRateWeighted += goalRate * visits;
  });

  if (skippedRows) warnings.push('Метрика: пропущено строк без даты ' + skippedRows + '.');

  return Object.keys(aggregated).map((key) => {
    const item = aggregated[key];
    const visits = Number(item.visits || 0);
    return {
      id: item.id,
      date: item.date,
      monthKey: item.monthKey,
      city: item.city,
      brand: item.brand,
      domain: item.domain,
      source: item.source,
      trafficSource: item.trafficSource,
      utmSource: item.utmSource,
      visits: Math.round(item.visits),
      users: Math.round(item.users),
      pageviews: Math.round(item.pageviews),
      bounceRate: visits ? roundNumber_(item.bounceWeighted / visits, 2) : 0,
      avgVisitDuration: visits ? roundNumber_(item.durationWeighted / visits, 2) : 0,
      goalVisits: Math.round(item.goalVisits),
      goalRate: visits ? roundNumber_(item.goalRateWeighted / visits, 2) : 0,
      updatedAt: new Date(),
      comment: 'Yandex Metrika API',
    };
  });
}

function replaceMetrikaRowsForRange_(records, range) {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.metrikaDaily);
  const existing = readObjects_(CONFIG.sheets.metrikaDaily).filter((row) => {
    const date = normalizeRoistatDate_(row.date);
    return date && (date < range.fromDate || date > range.toDate);
  });
  const nextObjects = existing.concat(records.map(normalizeMetrikaRecordForClient_));

  sheet.clearContents();
  sheet.getRange(1, 1, 1, HEADERS.Yandex_Metrika_Daily.length).setValues([HEADERS.Yandex_Metrika_Daily]);
  sheet.setFrozenRows(1);
  if (nextObjects.length) {
    sheet.getRange(2, 1, nextObjects.length, HEADERS.Yandex_Metrika_Daily.length)
      .setValues(nextObjects.map(metrikaRecordRow_));
  }
  sheet.autoResizeColumns(1, HEADERS.Yandex_Metrika_Daily.length);
  formatServiceSheetKeys_();

  return {
    updated: records.length,
    skippedRows: 0,
  };
}

function metrikaRecordRow_(record) {
  return HEADERS.Yandex_Metrika_Daily.map((header) => record[header] || '');
}

function normalizeMetrikaRecordForClient_(row) {
  return {
    id: String(row.id || ''),
    date: normalizeRoistatDate_(row.date),
    monthKey: String(row.monthKey || row.month || '').slice(0, 7),
    city: normalizeRoistatCity_(row.city) || String(row.city || 'Все'),
    brand: String(row.brand || 'Без бренда'),
    domain: normalizeRoistatDomain_(row.domain),
    source: canonicalMetrikaSource_(row.source || row.trafficSource, row.utmSource, row.domain),
    trafficSource: String(row.trafficSource || ''),
    utmSource: String(row.utmSource || ''),
    visits: Math.round(Number(row.visits || 0)),
    users: Math.round(Number(row.users || 0)),
    pageviews: Math.round(Number(row.pageviews || 0)),
    bounceRate: roundNumber_(Number(row.bounceRate || 0), 2),
    avgVisitDuration: roundNumber_(Number(row.avgVisitDuration || 0), 2),
    goalVisits: Math.round(Number(row.goalVisits || 0)),
    goalRate: roundNumber_(Number(row.goalRate || 0), 2),
    updatedAt: row.updatedAt || new Date(),
    comment: String(row.comment || ''),
  };
}

function metrikaDescriptorName_(descriptor) {
  if (typeof descriptor === 'string') return descriptor;
  if (!descriptor) return '';
  return String(descriptor.name || descriptor.id || descriptor.key || '');
}

function metrikaList_(value) {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') {
    return value.split(',').map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

function metrikaDimensionValue_(dimension) {
  if (dimension === null || dimension === undefined) return '';
  if (typeof dimension === 'string' || typeof dimension === 'number') return String(dimension);
  return String(dimension.name || dimension.id || dimension.value || '');
}

function metrikaDimensionBySuffix_(row, suffix) {
  const normalizedSuffix = String(suffix || '').toLowerCase().replace(/[^a-zа-я0-9]+/g, '');
  const dimensions = row.dimensions || {};
  const key = Object.keys(dimensions).find((item) => item.toLowerCase().replace(/[^a-zа-я0-9]+/g, '').indexOf(normalizedSuffix) >= 0);
  return key ? String(dimensions[key] || '') : '';
}

function metrikaMetricBySuffix_(row, suffix) {
  const normalizedSuffix = String(suffix || '').toLowerCase();
  const metrics = row.metrics || {};
  const key = Object.keys(metrics).find((item) => item.toLowerCase().indexOf(normalizedSuffix) >= 0);
  return key ? Number(metrics[key] || 0) : 0;
}

function metrikaGoalVisits_(row) {
  const metrics = row.metrics || {};
  const key = Object.keys(metrics).find((item) => /goal\d+visits/i.test(item) || /goal\d+reaches/i.test(item));
  return key ? Number(metrics[key] || 0) : 0;
}

function metrikaGoalRate_(row) {
  const metrics = row.metrics || {};
  const key = Object.keys(metrics).find((item) => /goal\d+conversionrate/i.test(item));
  return key ? Number(metrics[key] || 0) : 0;
}

function canonicalMetrikaSource_(trafficSource, utmSource, url) {
  const traffic = String(trafficSource || '').toLowerCase();
  const utm = String(utmSource || '').toLowerCase();
  const text = [traffic, utm, String(url || '').toLowerCase()].join(' ');
  const domain = normalizeRoistatDomain_(metrikaDomainFromUrl_(url));

  if (!text.trim() || traffic.indexOf('не определено') >= 0 || traffic.indexOf('undefined') >= 0 || traffic.indexOf('not set') >= 0) return 'Неизвестно';
  if (traffic.indexOf('прям') >= 0 || traffic === 'direct' || traffic.indexOf('direct traffic') >= 0) return 'Прямые визиты';
  if (domain === 'изи-драйв.рф' || traffic.indexOf('директ') >= 0 || utm.indexOf('direct') >= 0 || utm.indexOf('директ') >= 0 || text.indexOf('yandex_direct') >= 0 || text.indexOf('ydirect') >= 0) return 'Директ';
  if (text.indexOf('2gis') >= 0 || text.indexOf('2гис') >= 0 || text.indexOf('2 гис') >= 0 || text.indexOf('link.2gis') >= 0) return '2ГИС';
  if (text.indexOf('gkart') >= 0 || text.indexOf('google maps') >= 0 || text.indexOf('google') >= 0 || text.indexOf('гугл') >= 0) return 'Гугл Карты';
  if (text.indexOf('ykart') >= 0 || text.indexOf('ykar') >= 0 || text.indexOf('geoadv_maps') >= 0 || text.indexOf('яндекс карты') >= 0 || /(^|[:_\s-])ya($|[:_\s-])/.test(text)) return 'Яндекс Карты';
  if (text.indexOf('seo') >= 0 || text.indexOf('орган') >= 0 || text.indexOf('organic') >= 0 || text.indexOf('search') >= 0 || text.indexOf('поисков') >= 0) return 'SEO';
  if (text.indexOf('zoon') >= 0) return 'Zoon';
  if (text.indexOf('кеш') >= 0 || text.indexOf('кэш') >= 0 || text.indexOf('cashback') >= 0) return 'Рек/кешбэк';
  return 'Неизвестно';
}

function metrikaDomainFromUrl_(value) {
  const raw = String(value || '').trim();
  const urlMatch = raw.match(/^https?:\/\/([^/?#]+)/i);
  if (urlMatch) return urlMatch[1];
  return firstRoistatDomain_(raw);
}

function metrikaResultMessage_(updated, skippedRows, warnings) {
  const parts = ['Метрика: записано строк ' + updated];
  if (skippedRows) parts.push('пропущено строк ' + skippedRows);
  if (warnings && warnings.length) parts.push(unique_(warnings).slice(0, 3).join(' | '));
  return parts.join('. ');
}

function yandexMetrikaUserError_(error) {
  const message = sanitizeRoistatText_(error && error.message ? error.message : String(error));
  if (message.indexOf('HTTP 400') >= 0 || message.toLowerCase().indexOf('bad request') >= 0) {
    return 'Метрика вернула Bad Request: счетчик не принял часть метрик или измерений. Можно задать YANDEX_METRIKA_DIMENSIONS / YANDEX_METRIKA_METRICS в Script Properties. Детали: ' + message;
  }
  if (message.indexOf('HTTP 401') >= 0 || message.indexOf('HTTP 403') >= 0 || message.toLowerCase().indexOf('access') >= 0) {
    return 'Метрика не дала доступ. Проверьте YANDEX_METRIKA_TOKEN и доступ токена к счетчику. Детали: ' + message;
  }
  return message;
}

function refreshRoistatFields_() {
  const now = new Date();
  const metrics = normalizeRoistatDictionary_(fetchRoistatDictionary_('analytics/metrics-new'))
    .map((item) => ({
      kind: 'metric',
      name: item.name,
      title: item.title,
      updatedAt: now,
    }));
  const dimensions = normalizeRoistatDictionary_(fetchRoistatDictionary_('analytics/dimensions'))
    .map((item) => ({
      kind: 'dimension',
      name: item.name,
      title: item.title,
      updatedAt: now,
    }));
  const rows = metrics.concat(dimensions).filter((item) => item.name);
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.roistatFields);
  sheet.clearContents();
  sheet.getRange(1, 1, 1, HEADERS.Roistat_Fields.length).setValues([HEADERS.Roistat_Fields]);
  sheet.setFrozenRows(1);
  if (rows.length) {
    sheet.getRange(2, 1, rows.length, HEADERS.Roistat_Fields.length)
      .setValues(rows.map((row) => HEADERS.Roistat_Fields.map((header) => row[header] || '')));
  }
  sheet.autoResizeColumns(1, HEADERS.Roistat_Fields.length);
  return {
    metrics: metrics.length,
    dimensions: dimensions.length,
    message: 'Поля Roistat обновлены: метрик ' + metrics.length + ', измерений ' + dimensions.length + '.',
  };
}

function syncRoistatSources_(payload) {
  return syncRoistatRange_(payload, 'sources');
}

function syncRoistatBrands_(payload) {
  return syncRoistatRange_(payload, 'brands');
}

function syncRoistatSourcesFromSheet_(payload) {
  const range = normalizeRoistatDateRange_(payload);
  const warnings = [];

  try {
    const rawRows = readRoistatSourceSheetRows_(range, warnings);
    const result = writeRoistatSourceSheetRows_(rawRows, range, warnings);
    logRoistatSync_(result);
    return result;
  } catch (error) {
    const result = {
      kind: 'sources',
      fromDate: range.fromDate,
      toDate: range.toDate,
      status: 'error',
      message: 'Roistat-таблица источников не загрузилась: ' + salesErrorMessage_(error),
      sourceRows: 0,
      brandRows: 0,
      skippedRows: 0,
      updatedAt: new Date(),
    };
    logRoistatSync_(result);
    throw new Error(result.message);
  }
}

function readRoistatSourceSheetRows_(range, warnings) {
  const spreadsheet = SpreadsheetApp.openById(CONFIG.salesManagerSourcesSpreadsheetId);
  const settingsSheet = spreadsheet.getSheetByName('RS_Настройки') || spreadsheet.getSheetByName('RS_\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438');
  if (settingsSheet) {
    settingsSheet.getRange('B11').setValue(range.fromDate);
    settingsSheet.getRange('B12').setValue(range.toDate);
    SpreadsheetApp.flush();
  } else {
    warnings.push('Roistat-таблица: не найден лист RS_Настройки, период не удалось проставить автоматически.');
  }

  const reportSheet = spreadsheet.getSheetByName('\u043e\u0442\u0447\u0435\u0442') || spreadsheet.getSheetByName('report');
  if (!reportSheet || reportSheet.getLastRow() < 2) return [];
  const values = reportSheet.getDataRange().getDisplayValues();
  const headerIndex = values.findIndex((row) => row.some((cell) => roistatSourceSheetHeaderKind_(cell)));
  if (headerIndex < 0) {
    warnings.push('Roistat-таблица: в листе "отчет" не найдена строка заголовков.');
    return [];
  }

  const headers = values[headerIndex].map((cell) => roistatSourceSheetHeaderKind_(cell));
  const sourceIndex = headers.indexOf('source');
  if (sourceIndex < 0) {
    warnings.push('Roistat-таблица: в отчете нет колонки "Источник".');
    return [];
  }

  const dateIndex = headers.indexOf('date');
  const cityIndex = headers.indexOf('city');
  const leadsIndex = headers.indexOf('leads');
  const qualifiedIndex = headers.indexOf('qualified');
  const salesIndex = headers.indexOf('sales');
  const revenueIndex = headers.indexOf('revenue');
  const budgetIndex = headers.indexOf('budget');

  return values.slice(headerIndex + 1).map((row) => {
    const rowText = row.join(' ');
    const sourceText = String(row[sourceIndex] || '').trim();
    const source = canonicalRoistatSource_(sourceText + ' ' + rowText, sourceText);
    const cityText = cityIndex >= 0 ? row[cityIndex] : rowText;
    const city = normalizeRoistatCity_(cityText || rowText) || 'Все';
    const date = dateIndex >= 0 ? normalizeRoistatDate_(row[dateIndex]) || range.toDate : range.toDate;
    return {
      date: date,
      city: city,
      source: isRoistatMessageLead_(sourceText + ' ' + rowText) ? ROISTAT_SOURCE_OTHER : source,
      leads: leadsIndex >= 0 ? salesNumber_(row[leadsIndex]) : 0,
      qualified: qualifiedIndex >= 0 ? salesNumber_(row[qualifiedIndex]) : 0,
      sales: salesIndex >= 0 ? salesNumber_(row[salesIndex]) : 0,
      revenue: revenueIndex >= 0 ? salesNumber_(row[revenueIndex]) : 0,
      budget: budgetIndex >= 0 ? salesNumber_(row[budgetIndex]) : 0,
    };
  }).filter((row) => row.source && roistatHasAnyMetric_(row));
}

function roistatSourceSheetHeaderKind_(value) {
  const text = salesNormalizeText_(value);
  if (!text) return '';
  if (text.indexOf('\u0434\u0430\u0442') >= 0 || text === 'date') return 'date';
  if (text.indexOf('\u0433\u043e\u0440\u043e\u0434') >= 0 || text.indexOf('\u0432\u043e\u0440\u043e\u043d') >= 0 || text.indexOf('city') >= 0 || text.indexOf('pipeline') >= 0) return 'city';
  if (text.indexOf('\u0438\u0441\u0442\u043e\u0447') >= 0 || text.indexOf('source') >= 0) return 'source';
  if (text.indexOf('\u043b\u0438\u0434') >= 0 || text.indexOf('\u0437\u0430\u044f\u0432') >= 0 || text === 'leads') return 'leads';
  if (text.indexOf('\u043a\u0432\u0430\u043b') >= 0 || text.indexOf('ql') >= 0 || text.indexOf('qualified') >= 0) return 'qualified';
  if (text.indexOf('\u043f\u0440\u043e\u0434\u0430\u0436') >= 0 || text.indexOf('sales') >= 0) return 'sales';
  if (text.indexOf('\u0432\u044b\u0440\u0443\u0447') >= 0 || text.indexOf('revenue') >= 0) return 'revenue';
  if (text.indexOf('\u0440\u0430\u0441\u0445') >= 0 || text.indexOf('\u0437\u0430\u0442\u0440') >= 0 || text.indexOf('\u0431\u044e\u0434\u0436') >= 0 || text.indexOf('cost') >= 0 || text.indexOf('budget') >= 0) return 'budget';
  return salesSourceHeaderKind_(value);
}

function writeRoistatSourceSheetRows_(rawRows, range, warnings) {
  const aggregated = {};
  let skippedRows = 0;

  rawRows.forEach((row) => {
    const city = normalizeRoistatCity_(row.city) || 'Все';
    const source = canonicalRoistatSource_(row.source, row.source);
    const date = stringifyDate_(row.date || range.toDate);
    if (!source) {
      skippedRows += 1;
      return;
    }
    const target = ensureRoistatSourceAggregate_(aggregated, date, city, source);
    ROISTAT_METRIC_KEYS.forEach((metric) => {
      target[metric] += Number(row[metric] || 0);
    });
  });

  redistributeRoistatSourceOther_(aggregated, null, warnings);

  const records = Object.keys(aggregated).flatMap((key) => {
    const item = aggregated[key];
    if (item.source === ROISTAT_SOURCE_OTHER || !roistatHasAnyMetric_(item)) return [];
    const baseComment = '[SOURCE_CITY=' + item.city + '] Roistat spreadsheet [SOURCE_ATTRIBUTION=proportional-v1]';
    return [
      roistatSourceDailyRecord_(item, 'Лиды', item.leads, baseComment),
      roistatSourceDailyRecord_(item, 'Квалы', item.qualified, baseComment),
      roistatSourceDailyRecord_(item, 'Продажи', item.sales, baseComment + '; выручка: ' + Math.round(item.revenue) + '; расход: ' + Math.round(item.budget)),
    ];
  });

  deleteRoistatSourceRowsInRange_(range.fromDate, range.toDate);
  const upsertResult = records.length
    ? upsertRoistatSourceRecords_(records)
    : { updated: 0 };
  unique_(records.map((record) => record.month)).forEach(rebuildWeeklySummary_);

  return {
    kind: 'sources',
    fromDate: range.fromDate,
    toDate: range.toDate,
    status: warnings.length || skippedRows ? 'warning' : 'success',
    message: roistatResultMessage_('источники из Roistat-таблицы', upsertResult.updated, skippedRows, warnings),
    sourceRows: upsertResult.updated,
    brandRows: 0,
    skippedRows: skippedRows,
    updatedAt: new Date(),
  };
}

function deleteRoistatSourceRowsInRange_(fromDate, toDate) {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.daily);
  if (!sheet || sheet.getLastRow() < 2) return;
  const values = sheet.getRange(1, 1, sheet.getLastRow(), Math.max(sheet.getLastColumn(), HEADERS.Data_Daily.length)).getValues();
  const headers = values[0].map((header) => String(header || '').trim());
  const dateIndex = headers.indexOf('date');
  const cityIndex = headers.indexOf('city');
  const commentIndex = headers.indexOf('comment');
  if (dateIndex < 0 || cityIndex < 0 || commentIndex < 0) return;

  const rowsToDelete = [];
  values.slice(1).forEach((row, index) => {
    const date = stringifyDate_(row[dateIndex]);
    const city = String(row[cityIndex] || '');
    const comment = String(row[commentIndex] || '');
    if (city === 'источники' && date >= fromDate && date <= toDate && /Roistat (API|spreadsheet|report-\d+)/.test(comment)) {
      rowsToDelete.push(index + 2);
    }
  });

  const blocks = [];
  rowsToDelete.forEach((rowNumber) => {
    const block = blocks[blocks.length - 1];
    if (block && block.start + block.count === rowNumber) block.count += 1;
    else blocks.push({ start: rowNumber, count: 1 });
  });
  blocks.reverse().forEach((block) => sheet.deleteRows(block.start, block.count));
}

function upsertRoistatSourceRecords_(records) {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.daily);
  const rowsById = readRowNumbersById_(sheet, HEADERS.Data_Daily);
  const updates = [];
  const appended = [];
  records.forEach((record) => {
    const values = dailyRow_(record);
    const existing = rowsById[String(values[0])];
    if (existing && existing.length) updates.push({ row: existing[0], values: values });
    else appended.push(values);
  });
  const blocks = [];
  updates.sort((a, b) => a.row - b.row).forEach((update) => {
    const block = blocks[blocks.length - 1];
    if (block && block.start + block.values.length === update.row) block.values.push(update.values);
    else blocks.push({ start: update.row, values: [update.values] });
  });
  blocks.forEach((block) => sheet.getRange(block.start, 1, block.values.length, HEADERS.Data_Daily.length).setValues(block.values));
  if (appended.length) {
    const start = sheet.getLastRow() + 1;
    const extraRows = start + appended.length - 1 - sheet.getMaxRows();
    if (extraRows > 0) sheet.insertRowsAfter(sheet.getMaxRows(), extraRows);
    sheet.getRange(start, 1, appended.length, HEADERS.Data_Daily.length).setValues(appended);
  }
  return { updated: records.length };
}

function syncRoistatRange_(payload, kind) {
  const range = normalizeRoistatDateRange_(payload);
  const fields = getRoistatFieldMap_(kind);
  const dates = eachDateInRange_(range.fromDate, range.toDate);

  if (dates.length > 62) {
    throw new Error('Roistat: выберите период до 62 дней за один импорт, чтобы не упереться в лимиты Apps Script.');
  }

  try {
    const rawRows = [];
    const warnings = [].concat(fields.warnings || []);
    if (kind === 'sources') {
      const requestPayload = buildRoistatAnalyticsPayload_(fields, range.fromDate, range.toDate);
      requestPayload.interval = '1d';
      const result = fetchRoistatAnalyticsData_(requestPayload, fields, kind);
      warnings.push.apply(warnings, result.warnings || []);
      rawRows.push.apply(rawRows, extractRoistatDailyRows_(result.response, fields, range));
    } else {
      dates.forEach((date) => {
        const requestPayload = buildRoistatAnalyticsPayload_(fields, date, date);
        const result = fetchRoistatAnalyticsData_(requestPayload, fields, kind);
        warnings.push.apply(warnings, result.warnings || []);
        rawRows.push.apply(rawRows, extractRoistatRows_(result.response, fields, date));
      });
    }

    const result = kind === 'brands'
      ? writeRoistatBrandRows_(rawRows, fields, range, warnings)
      : writeRoistatSourceRows_(rawRows, fields, range, warnings);
    logRoistatSync_(result);
    return result;
  } catch (error) {
    const result = {
      kind: kind,
      fromDate: range.fromDate,
      toDate: range.toDate,
      status: 'error',
      message: roistatUserError_(error),
      sourceRows: 0,
      brandRows: 0,
      skippedRows: 0,
      updatedAt: new Date(),
    };
    logRoistatSync_(result);
    throw new Error(result.message);
  }
}

function writeRoistatSourceRows_(rawRows, fields, range, warnings) {
  const aggregated = {};
  let skippedRows = 0;

  rawRows.forEach((row) => {
    const date = stringifyDate_(row.syncDate || range.fromDate);
    const pipelineText = String(row.dimensions[fields.pipelineDimension] || '');
    if (pipelineText && ['мск аш', 'спб аш'].indexOf(salesNormalizeText_(pipelineText)) < 0) return;
    const cityText = String(row.dimensions[fields.cityDimension] || '');
    if (isRoistatMessageLead_(cityText)) return;
    const city = normalizeRoistatCity_(pipelineText) || normalizeRoistatCity_(cityText) || normalizeRoistatCity_(row.dimensions[fields.domainDimension]);
    const sourceText = fields.sourceDimensions.map((field) => String(row.dimensions[field] || '').trim()).find(Boolean) || '';
    const source = canonicalRoistatSource_(sourceText, row.dimensions[fields.domainDimension]);
    if (!city || !source) {
      skippedRows += 1;
      return;
    }

    roistatAddRowMetrics_(ensureRoistatSourceAggregate_(aggregated, date, city, source), row, fields);
  });

  if (skippedRows && !Object.keys(aggregated).length) {
    throw new Error('Roistat: не удалось определить город источников. Сохраненные данные не изменены. Проверьте ROISTAT_DIMENSION_CITY.');
  }
  redistributeRoistatSourceOther_(aggregated, null, warnings);

  const records = Object.keys(aggregated).flatMap((key) => {
    const item = aggregated[key];
    if (item.source === ROISTAT_SOURCE_OTHER || !roistatHasAnyMetric_(item)) return [];
    const baseComment = '[SOURCE_CITY=' + item.city + '] Roistat API [SOURCE_ATTRIBUTION=proportional-v1]';
    return [
      roistatSourceDailyRecord_(item, 'Лиды', item.leads, baseComment),
      roistatSourceDailyRecord_(item, 'Квалы', item.qualified, baseComment),
      roistatSourceDailyRecord_(item, 'Продажи', item.sales, baseComment + '; выручка: ' + Math.round(item.revenue) + '; расход: ' + Math.round(item.budget)),
    ];
  });

  deleteRoistatSourceRowsInRange_(range.fromDate, range.toDate);
  const upsertResult = records.length
    ? upsertRoistatSourceRecords_(records)
    : { updated: 0 };
  unique_(records.map((record) => record.month)).forEach(rebuildWeeklySummary_);

  return {
    kind: 'sources',
    fromDate: range.fromDate,
    toDate: range.toDate,
    status: warnings.length || skippedRows ? 'warning' : 'success',
    message: roistatResultMessage_('источники', upsertResult.updated, skippedRows, warnings),
    sourceRows: upsertResult.updated,
    brandRows: 0,
    skippedRows: skippedRows,
    updatedAt: new Date(),
  };
}

function writeRoistatBrandRows_(rawRows, fields, range, warnings) {
  const aggregated = {};
  let skippedRows = 0;

  rawRows.forEach((row) => {
    const dimensionText = roistatDimensionText_(row);
    const date = stringifyDate_(row.syncDate || range.fromDate);
    const city = normalizeRoistatCity_(dimensionText);
    const domain = normalizeRoistatDomain_(row.dimensions[fields.domainDimension] || firstRoistatDomain_(dimensionText));
    const brand = canonicalRoistatBrand_(domain, dimensionText);
    const source = isRoistatMessageLead_(dimensionText)
      ? ROISTAT_SOURCE_OTHER
      : canonicalRoistatSource_(dimensionText, domain);
    if (!city || !brand || !source) {
      skippedRows += 1;
      return;
    }

    const weekStart = mondayOfDate_(date);
    roistatAddRowMetrics_(ensureRoistatBrandAggregate_(aggregated, weekStart, city, brand, domain, source), row, fields);
  });

  const directMonthly = readRoistatDirectMonthlyMetrics_(warnings);
  redistributeRoistatBrandOther_(aggregated, directMonthly, warnings);

  const records = Object.keys(aggregated).flatMap((key) => {
    const item = aggregated[key];
    if (item.source === ROISTAT_SOURCE_OTHER || !roistatHasAnyMetric_(item)) return [];
    return [{
      id: 'roistat-brand-' + item.weekStart + '-' + citySlug_(item.city) + '-' + slug_(item.brand) + '-' + slug_(item.source),
      weekStart: item.weekStart,
      monthKey: item.monthKey,
      city: item.city,
      brand: item.brand,
      domain: item.domain,
      source: item.source,
      leads: Math.round(item.leads),
      qualified: Math.round(item.qualified),
      sales: Math.round(item.sales),
      revenue: Math.round(item.revenue),
      actualRevenue: Math.round(item.revenue),
      budget: Math.round(item.budget),
    }];
  });

  const upsertResult = records.length
    ? upsertRowsById_(CONFIG.sheets.brandPerformance, HEADERS.Brand_Performance_Weekly, records, brandPerformanceRow_)
    : { updated: 0 };

  return {
    kind: 'brands',
    fromDate: range.fromDate,
    toDate: range.toDate,
    status: warnings.length || skippedRows ? 'warning' : 'success',
    message: roistatResultMessage_('домены/бренды', upsertResult.updated, skippedRows, warnings),
    sourceRows: 0,
    brandRows: upsertResult.updated,
    skippedRows: skippedRows,
    updatedAt: new Date(),
  };
}

function roistatSourceDailyRecord_(item, metric, fact, comment) {
  const id = [item.date, 'source-roistat', citySlug_(item.city), slug_(item.source), slug_(metric)].join('-');
  return {
    id: id,
    date: item.date,
    month: String(item.date).slice(0, 7),
    week: weekOfMonth_(item.date),
    city: 'источники',
    channel: item.source,
    metric: metric,
    plan: 0,
    fact: Math.round(Number(fact || 0)),
    forecast: 0,
    recommendations: 0,
    omQualified: 0,
    comment: comment,
  };
}

function ensureRoistatSourceAggregate_(aggregated, date, city, source) {
  const key = [date, city, source].join('|');
  if (!aggregated[key]) {
    aggregated[key] = {
      date: date,
      city: city,
      source: source,
      leads: 0,
      qualified: 0,
      sales: 0,
      revenue: 0,
      budget: 0,
    };
  }
  return aggregated[key];
}

function ensureRoistatBrandAggregate_(aggregated, weekStart, city, brand, domain, source) {
  const key = [weekStart, city, brand, source].join('|');
  if (!aggregated[key]) {
    aggregated[key] = {
      weekStart: weekStart,
      monthKey: String(weekStart).slice(0, 7),
      city: city,
      brand: brand,
      domain: domain,
      source: source,
      leads: 0,
      qualified: 0,
      sales: 0,
      revenue: 0,
      budget: 0,
    };
  }
  if (!aggregated[key].domain && domain) aggregated[key].domain = domain;
  return aggregated[key];
}

function roistatAddRowMetrics_(item, row, fields) {
  item.leads += roistatMetricValue_(row, fields.metricMap.leads);
  item.qualified += roistatMetricValue_(row, fields.metricMap.qualified);
  item.sales += roistatMetricValue_(row, fields.metricMap.sales);
  item.revenue += roistatMetricValue_(row, fields.metricMap.revenue);
  item.budget += roistatMetricValue_(row, fields.metricMap.budget);
}

function roistatHasAnyMetric_(item) {
  return ROISTAT_METRIC_KEYS.some((metric) => Math.round(Math.abs(Number(item[metric] || 0))) > 0);
}

function roistatSumMetric_(items, metric) {
  return items.reduce((sum, item) => sum + Number(item[metric] || 0), 0);
}

function roistatCanReceiveOther_(source, directLocked) {
  return source
    && source !== ROISTAT_SOURCE_OTHER
    && source !== ROISTAT_SOURCE_CASHBACK
    && source !== 'Неизвестно'
    && source !== ROISTAT_SOURCE_DIRECT;
}

function roistatAllocateAmount_(amount, recipients, weightGetter) {
  const total = Math.round(Number(amount || 0));
  if (!total || !recipients.length) return [];

  const rawWeights = recipients.map((item) => Math.max(0, Number(weightGetter(item) || 0)));
  const weightTotal = rawWeights.reduce((sum, value) => sum + value, 0);
  const weights = weightTotal > 0 ? rawWeights : recipients.map(() => 1);
  const normalizedTotal = weights.reduce((sum, value) => sum + value, 0) || recipients.length;
  const allocations = recipients.map((item, index) => {
    const exact = total * weights[index] / normalizedTotal;
    return {
      item: item,
      value: Math.floor(exact),
      rest: exact - Math.floor(exact),
      index: index,
    };
  });

  let remainder = total - allocations.reduce((sum, item) => sum + item.value, 0);
  allocations
    .slice()
    .sort((a, b) => b.rest - a.rest || a.index - b.index)
    .forEach((item) => {
      if (remainder <= 0) return;
      item.value += 1;
      remainder -= 1;
    });

  return allocations.filter((item) => item.value > 0);
}

function readRoistatDirectMonthlyMetrics_(warnings) {
  const empty = { byMonthCity: {}, byMonthCityBrand: {} };
  try {
    const spreadsheet = SpreadsheetApp.openById(CONFIG.roistatDirectSpreadsheetId);
    const sheet = spreadsheet.getSheetByName(CONFIG.roistatDirectMonthlySheet);
    if (!sheet) {
      warnings.push('Директ: не найден лист "' + CONFIG.roistatDirectMonthlySheet + '" для переразметки источников.');
      return empty;
    }
    return parseRoistatDirectMonthlyValues_(sheet.getDataRange().getDisplayValues());
  } catch (error) {
    warnings.push('Директ: не удалось прочитать таблицу переразметки, строки "Другие" будут распределены без нее.');
    return empty;
  }
}

function parseRoistatDirectMonthlyValues_(values) {
  const result = { byMonthCity: {}, byMonthCityBrand: {} };
  if (!values || values.length < 4) return result;

  const metricRows = roistatDirectMetricRows_(values);
  const groupRow = values[1] || [];
  const monthRow = values[2] || [];
  let activeGroup = '';

  for (let column = 0; column < monthRow.length; column += 1) {
    const rawGroup = String(groupRow[column] || '').trim();
    if (rawGroup) {
      activeGroup = /итог/i.test(rawGroup) ? '' : rawGroup;
    }
    if (!activeGroup) continue;

    const monthKey = roistatMonthKeyFromRuLabel_(monthRow[column]);
    const city = roistatDirectCity_(activeGroup);
    if (!monthKey || !city) continue;

    const brand = roistatDirectBrand_(activeGroup);
    const bucket = roistatDirectMetricBucket_();
    Object.keys(metricRows).forEach((metric) => {
      bucket[metric] = salesNumber_(values[metricRows[metric]][column]);
    });
    if (!roistatHasAnyMetric_(bucket)) continue;

    roistatAddDirectBucket_(result.byMonthCity, [monthKey, city].join('|'), bucket);
    if (brand) {
      roistatAddDirectBucket_(result.byMonthCityBrand, [monthKey, city, slug_(brand)].join('|'), bucket);
    }
  }

  return result;
}

function roistatDirectMetricRows_(values) {
  const rows = {};
  values.forEach((row, index) => {
    const label = String(row.slice(0, 3).join(' ') || '').toLowerCase();
    if (label.indexOf('лид') >= 0 && rows.leads === undefined) rows.leads = index;
    if ((label.indexOf('квал') >= 0 || label.indexOf('ql') >= 0) && rows.qualified === undefined) rows.qualified = index;
    if (label.indexOf('продаж') >= 0 && label.indexOf('стоим') < 0 && label.indexOf('выруч') < 0 && rows.sales === undefined) rows.sales = index;
    if (label.indexOf('выруч') >= 0 && rows.revenue === undefined) rows.revenue = index;
    if (label.indexOf('траты всего') >= 0) rows.budget = index;
    if (label.indexOf('рек бюджет') >= 0 && rows.budget === undefined) rows.budget = index;
  });
  return rows;
}

function roistatDirectMetricBucket_() {
  return { leads: 0, qualified: 0, sales: 0, revenue: 0, budget: 0 };
}

function roistatAddDirectBucket_(map, key, bucket) {
  if (!map[key]) map[key] = roistatDirectMetricBucket_();
  ROISTAT_METRIC_KEYS.forEach((metric) => {
    map[key][metric] += Number(bucket[metric] || 0);
  });
}

function roistatMonthKeyFromRuLabel_(value) {
  const lower = String(value || '').toLowerCase().replace(/ё/g, 'е').trim();
  const months = {
    январь: '01',
    февраль: '02',
    март: '03',
    апрель: '04',
    май: '05',
    июнь: '06',
    июль: '07',
    август: '08',
    сентябрь: '09',
    октябрь: '10',
    ноябрь: '11',
    декабрь: '12',
  };
  const monthName = Object.keys(months).find((name) => lower.indexOf(name) >= 0);
  return monthName ? '2026-' + months[monthName] : '';
}

function roistatDirectCity_(value) {
  const lower = String(value || '').toLowerCase();
  if (lower.indexOf('автосити') >= 0) return 'СПБ';
  if (lower.indexOf('спб') >= 0 || lower.indexOf('питер') >= 0 || lower.indexOf('санкт') >= 0) return 'СПБ';
  if (lower.indexOf('мск') >= 0 || lower.indexOf('москва') >= 0) return 'МСК';
  return '';
}

function roistatDirectBrand_(value) {
  const lower = String(value || '').toLowerCase();
  if (lower.indexOf('автосити') >= 0) return 'АвтоСити';
  if (lower.indexOf('автодрайв') >= 0) return 'Автодрайв';
  if (lower.indexOf('изидрайв') >= 0 || lower.indexOf('изи драйв') >= 0 || lower.indexOf('изи-драйв') >= 0) return 'изи-драйв.рф';
  return String(value || '').replace(/\b(мск|спб)\b/ig, '').trim();
}

function redistributeRoistatSourceOther_(aggregated, directMonthly, warnings) {
  const groups = {};
  const periodWeights = {};
  Object.keys(aggregated).forEach((key) => {
    const item = aggregated[key];
    const groupKey = [String(item.date).slice(0, 7), item.city].join('|');
    if (!groups[groupKey]) groups[groupKey] = { items: [], other: [] };
    groups[groupKey].items.push(item);
    if (item.source === ROISTAT_SOURCE_OTHER) groups[groupKey].other.push(item);
    else {
      const periodKey = [String(item.date).slice(0, 7), item.city].join('|');
      if (!periodWeights[periodKey]) periodWeights[periodKey] = {};
      if (!periodWeights[periodKey][item.source]) periodWeights[periodKey][item.source] = {};
      ROISTAT_METRIC_KEYS.forEach((metric) => {
        const weights = periodWeights[periodKey][item.source];
        weights[metric] = Number(weights[metric] || 0) + Math.max(0, Number(item[metric] || 0));
      });
    }
  });

  let otherMoved = 0;
  Object.keys(groups).forEach((groupKey) => {
    const group = groups[groupKey];
    if (!group.other.length) return;
    ROISTAT_METRIC_KEYS.forEach((metric) => {
      const weights = periodWeights[groupKey] || {};
      [1, -1].forEach((sign) => {
        const others = group.other.filter((item) => Math.round(Number(item[metric] || 0)) * sign > 0).sort((a, b) => String(a.date).localeCompare(String(b.date)));
        const total = others.reduce((sum, item) => sum + Math.abs(Math.round(Number(item[metric] || 0))), 0);
        if (!total) return;
        const receivers = Object.keys(weights).filter((source) => weights[source][metric] > 0).map((source) => ({ source: source, weight: weights[source][metric], remaining: 0 }));
        if (!receivers.length) {
          throw new Error('Roistat: нет распознанных источников для пропорционального распределения ' + metric + ' (' + groupKey + '). Сохраненные данные не изменены.');
        }
        // Fix each source's quota for the entire period before assigning dates.
        // Spending those quotas preserves both monthly shares and daily totals.
        roistatAllocateAmount_(total, receivers, (item) => item.weight).forEach((allocation) => { allocation.item.remaining = allocation.value; });
        others.forEach((otherItem) => {
          const amount = Math.abs(Math.round(Number(otherItem[metric] || 0)));
          roistatAllocateAmount_(amount, receivers, (item) => item.remaining).forEach((allocation) => {
            const target = ensureRoistatSourceAggregate_(aggregated, otherItem.date, otherItem.city, allocation.item.source);
            target[metric] += allocation.value * sign;
            allocation.item.remaining -= allocation.value;
          });
          otherItem[metric] = 0;
          otherMoved += amount;
        });
      });
    });
  });

  if (otherMoved) warnings.push('Нераспознанное и мессенджеры распределены расчетно по всем остальным источникам, включая Директ и Рек/кешбэк: по исходным долям выбранного периода в каждом месяце и городе, отдельно для каждого показателя. Месячные доли и дневные итоги сохранены с точностью до целочисленного округления.');
}

function redistributeRoistatBrandOther_(aggregated, directMonthly, warnings) {
  const groups = {};
  Object.keys(aggregated).forEach((key) => {
    const item = aggregated[key];
    const groupKey = [item.monthKey, item.city, slug_(item.brand)].join('|');
    if (!groups[groupKey]) groups[groupKey] = { items: [], other: [] };
    groups[groupKey].items.push(item);
    if (item.source === ROISTAT_SOURCE_OTHER) groups[groupKey].other.push(item);
  });

  let otherMoved = 0;
  Object.keys(groups).forEach((groupKey) => {
    const group = groups[groupKey];
    if (!group.other.length) return;
    const directTarget = directMonthly.byMonthCityBrand[groupKey];
    const directLocked = directTarget && roistatHasAnyMetric_(directTarget);

    const knownSources = unique_(group.items.map((item) => item.source).filter((source) => roistatCanReceiveOther_(source, directLocked)));
    const receiverSources = knownSources.length
      ? knownSources
      : ROISTAT_SOURCE_FALLBACK_DISTRIBUTION.filter((source) => roistatCanReceiveOther_(source, directLocked));

    group.other.forEach((otherItem) => {
      ROISTAT_METRIC_KEYS.forEach((metric) => {
        const amount = Math.round(Number(otherItem[metric] || 0));
        if (amount <= 0 || !receiverSources.length) return;
        const receivers = receiverSources.map((source) => ensureRoistatBrandAggregate_(
          aggregated,
          otherItem.weekStart,
          otherItem.city,
          otherItem.brand,
          otherItem.domain,
          source
        ));
        roistatAllocateAmount_(amount, receivers, (item) => item[metric]).forEach((allocation) => {
          allocation.item[metric] += allocation.value;
        });
        otherItem[metric] = 0;
        otherMoved += amount;
      });
    });
  });

  if (otherMoved) warnings.push('Бренды: строки "Другие" и мессенджеры распределены пропорционально по рабочим источникам; Директ и Рек/кешбэк не затронуты.');
}

function getRoistatFieldMap_(kind) {
  const properties = PropertiesService.getScriptProperties();
  const metricsDictionary = safeRoistatDictionary_('analytics/metrics-new');
  const dimensionsDictionary = safeRoistatDictionary_('analytics/dimensions');
  const warnings = [];

  const metricMap = {
    leads: roistatFieldOverride_('ROISTAT_METRIC_LEADS') || selectRoistatField_(metricsDictionary, ['leads', 'lead_count', 'leads_count'], ['лид', 'заявк'], 'leads'),
    qualified: roistatFieldOverride_('ROISTAT_METRIC_QUALIFIED') || selectRoistatField_(metricsDictionary, ['custom_18', 'ql', 'qualified', 'qualified_leads', 'quality_leads', 'target_leads', 'kval'], ['квал', 'целев'], 'custom_18'),
    sales: roistatFieldOverride_('ROISTAT_METRIC_SALES') || selectRoistatField_(metricsDictionary, ['payment_sales', 'custom_9', 'sales', 'new_sales', 'payment_first_sales', 'orders', 'sales_count', 'paid_orders'], ['продаж по дате оплаты', 'оплат', 'продаж', 'сделк'], 'payment_sales'),
    revenue: roistatFieldOverride_('ROISTAT_METRIC_REVENUE') || selectRoistatField_(metricsDictionary, ['payment_revenue', 'revenue', 'first_sales_revenue', 'payment_first_sales_revenue', 'income', 'profit', 'sales_revenue', 'order_revenue'], ['выруч', 'доход', 'revenue'], 'payment_revenue'),
    budget: roistatFieldOverride_('ROISTAT_METRIC_BUDGET') || selectRoistatField_(metricsDictionary, ['marketing_cost', 'cost', 'expenses', 'ad_cost', 'advertising_cost', 'budget'], ['маркетинг', 'расход', 'затрат', 'бюджет', 'cost'], 'marketing_cost'),
  };

  if (!metricMap.qualified) warnings.push('Не нашла метрику КВАЛ в справочнике Roistat. Если КВАЛ не загрузится, задайте Script Property ROISTAT_METRIC_QUALIFIED.');
  if (!metricMap.revenue) warnings.push('Не нашла метрику выручки в справочнике Roistat. Если выручка нужна, задайте Script Property ROISTAT_METRIC_REVENUE.');

  const sourceDimensions = [
    roistatDimensionOverride_('ROISTAT_DIMENSION_SOURCE') || selectRoistatField_(dimensionsDictionary, ['custom_dimension_1', 'order_field_10', 'marker_level_1', 'utm_source', 'source'], ['источник', 'реклам'], 'custom_dimension_1'),
    selectRoistatField_(dimensionsDictionary, ['marker_level_1', 'utm_source'], ['источник', 'реклам'], 'marker_level_1'),
    selectRoistatField_(dimensionsDictionary, ['marker_level_2', 'utm_medium'], ['канал', 'medium'], 'marker_level_2'),
    selectRoistatField_(dimensionsDictionary, ['marker_level_3', 'utm_campaign'], ['кампан'], 'marker_level_3'),
  ];
  const hostDimension = roistatDimensionOverride_('ROISTAT_DIMENSION_DOMAIN') || selectRoistatField_(dimensionsDictionary, ['custom_dimension_3', 'order_field_94', 'host', 'domain'], ['бренд/домен', 'домен', 'host'], 'custom_dimension_3');
  const cityDimension = roistatDimensionOverride_('ROISTAT_DIMENSION_CITY') || selectRoistatField_(dimensionsDictionary, ['order_field_2', 'custom_dimension_6', 'pipeline', 'funnel', 'project', 'city'], ['воронк', 'город', 'мск', 'спб'], 'order_field_2');
  const leadTypeDimension = roistatDimensionOverride_('ROISTAT_DIMENSION_LEAD_TYPE') || selectRoistatField_(dimensionsDictionary, ['order_field_21', 'lead_type', 'order_type', 'request_type'], ['тип лида', 'тип заявки'], 'order_field_21');
  const pipelineDimension = selectRoistatField_(dimensionsDictionary, ['order_field_2', 'pipeline'], ['воронка продаж'], 'order_field_2');

  const dimensions = unique_(kind === 'sources'
    ? [sourceDimensions[0], cityDimension, pipelineDimension].filter(Boolean)
    : []
      .concat(kind === 'brands' ? [hostDimension] : sourceDimensions)
      .concat(kind === 'brands' ? sourceDimensions.slice(0, 2) : [hostDimension])
      .concat([cityDimension, leadTypeDimension])
      .filter(Boolean),
  );
  const metrics = unique_(Object.keys(metricMap).map((key) => metricMap[key]).filter(Boolean));

  if (!dimensions.length) warnings.push('Не нашла измерения Roistat для источников/доменов.');
  if (!metrics.length) warnings.push('Не нашла метрики Roistat для импорта.');

  return {
    dimensions: dimensions,
    allDimensions: unique_(dimensions.concat(sourceDimensions).concat([hostDimension, cityDimension, leadTypeDimension]).filter(Boolean)),
    sourceDimensions: sourceDimensions.filter(Boolean),
    domainDimension: hostDimension,
    cityDimension: cityDimension,
    leadTypeDimension: leadTypeDimension,
    pipelineDimension: pipelineDimension,
    metrics: metrics,
    metricMap: metricMap,
    warnings: warnings,
    projectId: properties.getProperty(CONFIG.roistatProjectProperty) || CONFIG.roistatDefaultProjectId,
  };
}

function buildRoistatAnalyticsPayload_(fields, fromDate, toDate) {
  return {
    dimensions: fields.dimensions,
    metrics: fields.metrics,
    period: {
      from: fromDate + 'T00:00:00+0300',
      to: toDate + 'T23:59:59+0300',
    },
  };
}

function fetchRoistatAnalyticsData_(payload, fields, kind) {
  // Source attribution needs every requested metric and the city dimension.
  // Do not silently replace a rejected report with a partial one full of zeroes.
  if (kind === 'sources') {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        return { response: fetchRoistatEndpoint_('analytics/data', payload), warnings: [] };
      } catch (error) {
        if (attempt === 2 || !/HTTP (429|500|502|503|504)\b|timed?\s*out|timeout/i.test(String(error.message || error))) throw error;
        Utilities.sleep(500 * (attempt + 1));
      }
    }
  }
  const attempts = roistatAnalyticsAttempts_(payload, fields, kind);
  const errors = [];
  for (let index = 0; index < attempts.length; index += 1) {
    const attempt = attempts[index];
    try {
      const response = fetchRoistatEndpoint_('analytics/data', attempt.payload);
      const warnings = index === 0
        ? []
        : ['Roistat отклонил полный запрос, импорт выполнен по упрощенному набору: ' + attempt.note + '. ' + roistatRequestFields_(attempt.payload)];
      return { response: response, warnings: warnings };
    } catch (error) {
      errors.push(roistatUserError_(error));
    }
  }
  throw new Error(errors.slice(0, 3).join(' | '));
}

function roistatAnalyticsAttempts_(payload, fields, kind) {
  const metricSets = [
    fields.metrics,
    unique_([fields.metricMap.leads, fields.metricMap.qualified, fields.metricMap.sales].filter(Boolean)),
    unique_([fields.metricMap.leads, fields.metricMap.sales].filter(Boolean)),
    unique_([fields.metricMap.leads].filter(Boolean)),
  ].filter((set) => set.length);

  const sourceDimension = fields.sourceDimensions[0];
  const secondSourceDimension = fields.sourceDimensions[1];
  const dimensionSets = kind === 'brands'
    ? [
        [fields.domainDimension, sourceDimension, fields.cityDimension, fields.leadTypeDimension],
        [fields.domainDimension, sourceDimension, fields.cityDimension],
        [fields.domainDimension, fields.cityDimension],
        [fields.domainDimension],
      ]
    : [
        [sourceDimension, secondSourceDimension, fields.domainDimension, fields.cityDimension, fields.leadTypeDimension],
        [sourceDimension, fields.domainDimension, fields.cityDimension],
        [sourceDimension, fields.cityDimension],
        [sourceDimension],
      ];

  const attempts = [];
  dimensionSets.forEach((dimensions, dimensionIndex) => {
    metricSets.forEach((metrics, metricIndex) => {
      const cleanedDimensions = unique_((dimensions || []).filter(Boolean));
      const cleanedMetrics = unique_((metrics || []).filter(Boolean));
      if (!cleanedDimensions.length || !cleanedMetrics.length) return;
      attempts.push({
        payload: {
          dimensions: cleanedDimensions,
          metrics: cleanedMetrics,
          period: payload.period,
        },
        note: 'вариант ' + (dimensionIndex + 1) + '/' + (metricIndex + 1),
      });
    });
  });
  return uniqueJson_(attempts);
}

function getAmoCrmStatus_() {
  const properties = PropertiesService.getScriptProperties();
  return {
    hasAccessToken: Boolean(properties.getProperty(CONFIG.amoCrmAccessTokenProperty)),
    apiDomain: normalizeAmoCrmApiDomain_(properties.getProperty(CONFIG.amoCrmApiDomainProperty) || CONFIG.amoCrmDefaultApiDomain),
    hasIntegrationId: Boolean(properties.getProperty(CONFIG.amoCrmIntegrationIdProperty)),
    hasSecretKey: Boolean(properties.getProperty(CONFIG.amoCrmSecretKeyProperty)),
  };
}

function testAmoCrmConnection_() {
  const account = fetchAmoCrmEndpoint_('/api/v4/account', {});
  return {
    status: 'success',
    message: 'amoCRM подключена: ' + String(account.name || account.id || 'account'),
    accountId: account.id || '',
    accountName: account.name || '',
    apiDomain: getAmoCrmStatus_().apiDomain,
  };
}

function syncAmoCrmLeads_(payload) {
  const today = Utilities.formatDate(new Date(), 'GMT', 'yyyy-MM-dd');
  const fromDate = normalizeAmoCrmDate_(payload && payload.fromDate, today);
  const toDate = normalizeAmoCrmDate_(payload && payload.toDate, fromDate);
  const warnings = [];
  let psSnapshot;
  let psReadWarning = '';
  try {
    psSnapshot = readMainPsSalesSnapshot_(fromDate, toDate);
  } catch (error) {
    psReadWarning = 'ПС: ошибка чтения выгрузки; сохранённые оплаты не изменены. ' + String(error && error.message || error);
  }
  ensureAmoCrmRawLeadSheet_();
  const dictionaries = salesFetchAmoDictionaries_();
  const leads = salesFetchAmoLeadsForDateRange_(fromDate, toDate, warnings, dictionaries);
  const records = leads.map((lead) => amoCrmLeadRecord_(lead, dictionaries));
  const rawRefresh = prepareDailyAmoRawRefresh_(records, readAmoCrmRawLeadObjectsFast_());
  const upsertResult = rawRefresh.recordsToWrite.length
    ? upsertRowsById_(CONFIG.sheets.amoCrmRawLeads, HEADERS.AmoCRM_Raw_Leads, rawRefresh.recordsToWrite, amoCrmLeadRow_)
    : { updated: 0 };
  const trafficSnapshot = readMainAmoTrafficSalesSnapshot_(fromDate, toDate, rawRefresh.cachedRecords);
  const factRecords = new Map();
  (trafficSnapshot.cohortRecords || []).concat(records).forEach((record) => {
    factRecords.set(String(record.leadId || record.id || '').trim(), record);
  });
  const mainReportResult = syncAmoCrmMainReportFacts_(Array.from(factRecords.values()), fromDate, toDate, warnings, { replacedAmoIds: trafficSnapshot.replacedAmoIds, deferSummary: true });
  const trafficResult = syncMainAmoTrafficSales_(trafficSnapshot);
  const psResult = psReadWarning ? {
    updated: 0, months: [], sales: null, coverageByMonth: {},
    warnings: [psReadWarning], status: 'warning', message: psReadWarning,
  } : syncMainPsSales_({ fromDate: fromDate, toDate: toDate }, psSnapshot, { deferSummary: true });
  const finalSummaryMonths = unique_((mainReportResult.months || []).concat(psResult.months || []));
  finalSummaryMonths.forEach(rebuildWeeklySummary_);
  const rebuiltMonths = unique_(finalSummaryMonths.concat(trafficResult.months || []));
  warnings.push.apply(warnings, psResult.warnings || []);
  const result = {
    kind: 'leads',
    fromDate: fromDate,
    toDate: toDate,
    status: psResult.status === 'warning' ? 'warning' : 'success',
    message: 'Отчет обновлен: лиды, КВАЛ и продажи от трафика — по дате прихода в amoCRM; оплаты — по дате оплаты ПС. ' + psResult.message,
    rows: upsertResult.updated,
    mainReportRows: mainReportResult.updated + trafficResult.updated + psResult.updated,
    salesSource: 'PS',
    mainReportSales: psResult.sales,
    mainReportTrafficSales: trafficResult,
    mainReportAmoSalesAudit: mainReportResult.amoSalesAudit,
    salesCoverageByMonth: psResult.coverageByMonth,
    monthsRebuilt: rebuiltMonths,
    warnings: warnings,
    updatedAt: new Date(),
  };
  logAmoCrmSync_(result);
  return result;
}

function syncAmoCrmMainReportFacts_(records, fromDate, toDate, warnings, options) {
  const replacedAmoIds = options && options.replacedAmoIds || readNewCrmReplacedAmoIds_();
  const dates = eachDateInRange_(fromDate, toDate);
  const cities = ['МСК', 'СПБ'];
  const metrics = ['Лиды', 'Квалы'];
  const aggregated = {};
  const omQualified = {};
  const sales = { deals: 0, doubleDeals: 0, count: 0, byDay: {} };

  dates.forEach((date) => {
    cities.forEach((city) => {
      metrics.forEach((metric) => {
        aggregated[date + '|' + city + '|' + metric] = 0;
      });
    });
  });

  const reportConfig = {
    monthKey: String(fromDate || '').slice(0, 7),
    periodMode: 'custom',
    periodStart: fromDate,
    periodEnd: toDate,
  };

  const uniqueRecords = new Map();
  (records || []).forEach((record) => {
    const id = String(record.leadId || '').trim();
    if (id) uniqueRecords.set(id, record);
  });
  Array.from(uniqueRecords.values()).forEach((record) => {
    const lead = salesAmoLeadFromCachedRecord_(record);
    const leadFacts = salesAmoLeadFacts_(lead, { users: {}, pipelines: {}, statuses: {} }, reportConfig);
    const sale = salesAmoSalesFacts_(lead, { users: {}, pipelines: {} }, reportConfig);
    if (sale && sale.closedInMonth) {
      const count = salesAmoDealCount_(sale);
      sales.deals += 1;
      sales.doubleDeals += sale.isDoubleAB ? 1 : 0;
      sales.count += count;
      const day = sales.byDay[sale.closedDate] || { deals: 0, doubleDeals: 0, count: 0 };
      day.deals += 1;
      day.doubleDeals += sale.isDoubleAB ? 1 : 0;
      day.count += count;
      sales.byDay[sale.closedDate] = day;
    }
    if (replacedAmoIds.has(String(record.leadId || record.id || '').trim())) return;
    const normalized = salesNormalizeAmoLead_(lead, { users: {}, pipelines: {}, statuses: {} }, reportConfig);
    const counts = salesAmoTrafficCounts_(normalized, leadFacts);
    if (leadFacts && leadFacts.createdInMonth) {
      const leadKey = leadFacts.createdDate + '|' + leadFacts.city + '|Лиды';
      aggregated[leadKey] = (aggregated[leadKey] || 0) + counts.leads;
    }
    if (!normalized || normalized.exclude || (cities.indexOf(normalized.city) < 0)) return;

    if (normalized.createdDate >= fromDate && normalized.createdDate <= toDate) {
      const qualifiedKey = normalized.createdDate + '|' + normalized.city + '|Квалы';
      aggregated[qualifiedKey] = (aggregated[qualifiedKey] || 0) + counts.qualified;
      omQualified[qualifiedKey] = (omQualified[qualifiedKey] || 0) + counts.omQualified;
    }

  });

  const currentById = {};
  readObjects_(CONFIG.sheets.daily).forEach((row) => {
    currentById[String(row.id || '')] = row;
  });

  const rows = [];
  dates.forEach((date) => {
    cities.forEach((city) => {
      metrics.forEach((metric) => {
        const id = dailyRecordId_(date, city, metric, 'Город');
        const current = currentById[id] || {};
        rows.push({
          id: id,
          date: date,
          month: String(date).slice(0, 7),
          week: weekOfMonth_(date),
          city: city,
          channel: 'Город',
          metric: metric,
          plan: Number(current.plan || 0),
          fact: Math.round(Number(aggregated[date + '|' + city + '|' + metric] || 0)),
          forecast: current.forecast !== undefined && current.forecast !== '' ? Number(current.forecast || 0) : Number(current.plan || 0),
          comment: metric === 'Лиды' ? salesAmoAllLeadsComment_(current.comment) : current.comment || 'amoCRM',
          recommendations: Number(current.recommendations || 0),
          omQualified: metric === 'Квалы' ? Number(omQualified[date + '|' + city + '|' + metric] || 0) : 0,
          omLeads: metric === 'Лиды' ? 0 : '',
        });
      });
    });
  });

  const upsertResult = rows.length
    ? upsertRowsById_(CONFIG.sheets.daily, HEADERS.Data_Daily, rows, dailyRow_)
    : { updated: 0 };
  const rebuiltMonths = unique_(dates.map((date) => String(date).slice(0, 7)));
  if (!options || !options.deferSummary) rebuiltMonths.forEach(rebuildWeeklySummary_);
  if (warnings) {
    warnings.push('amoCRM: лиды и КВАЛ относятся к дате прихода. Лиды включают все этапы, источники и типы внутри городских воронок, кроме двух исключённых штатных ответственных и закрытых отказов «Чат». КВАЛ сохраняет отдельные правила квалификации и разделение ОП/ОМ. Все успешные продажи от трафика и оплаты ПС сохраняются.');
  }
  return { updated: upsertResult.updated, months: rebuiltMonths, amoSalesAudit: sales };
}

function ensureAmoCrmRawLeadSheet_() {
  const ss = getWeeklyReportSpreadsheet_();
  let sheet = ss.getSheetByName(CONFIG.sheets.amoCrmRawLeads);
  if (!sheet) sheet = ss.insertSheet(CONFIG.sheets.amoCrmRawLeads);
  const headers = HEADERS.AmoCRM_Raw_Leads;
  const current = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  if (current.join('|') !== headers.join('|')) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function fetchAmoCrmLeads_(fromDate, toDate) {
  const createdFrom = Math.floor(new Date(fromDate + 'T00:00:00Z').getTime() / 1000);
  const createdTo = Math.floor(new Date(toDate + 'T23:59:59Z').getTime() / 1000);
  const result = [];
  let page = 1;

  while (page <= 80) {
    const response = fetchAmoCrmEndpoint_('/api/v4/leads', {
      limit: 250,
      page: page,
      'with': 'contacts,source_id,loss_reason',
      'filter[created_at][from]': createdFrom,
      'filter[created_at][to]': createdTo,
    });
    const leads = response && response._embedded && Array.isArray(response._embedded.leads)
      ? response._embedded.leads
      : [];
    if (!leads.length) break;
    result.push.apply(result, leads);
    if (!response._links || !response._links.next || !response._links.next.href) break;
    page += 1;
  }

  return result;
}

function fetchAmoCrmEndpoint_(path, params, options) {
  const properties = PropertiesService.getScriptProperties();
  const token = String(properties.getProperty(CONFIG.amoCrmAccessTokenProperty) || '').trim();
  if (!token) {
    throw new Error('Не задан AMOCRM_ACCESS_TOKEN в Script Properties.');
  }

  const baseUrl = getAmoCrmApiBaseUrl_();
  const query = amoCrmQuery_(params || {});
  const response = UrlFetchApp.fetch(baseUrl + path + (query ? '?' + query : ''), {
    method: 'get',
    headers: {
      Authorization: 'Bearer ' + token,
      Accept: 'application/json',
    },
    muteHttpExceptions: true,
  });
  const status = response.getResponseCode();
  const text = response.getContentText();
  let parsed = null;
  try {
    parsed = JSON.parse(text);
  } catch (ignore) {
    parsed = null;
  }
  if (status < 200 || status >= 300) {
    throw new Error('amoCRM HTTP ' + status + ': ' + sanitizeAmoCrmText_(text));
  }
  if (options && options.strictLeadList) {
    if (status === 204) return { _embedded: { leads: [] } };
    if (!parsed || !parsed._embedded || !Array.isArray(parsed._embedded.leads)) {
      throw new Error('amoCRM: некорректный ответ списка сделок; этап не подтверждён.');
    }
  }
  return parsed || {};
}

function fetchAmoCrmEndpointPages_(path, paramsList, warnings, label) {
  const properties = PropertiesService.getScriptProperties();
  const token = String(properties.getProperty(CONFIG.amoCrmAccessTokenProperty) || '').trim();
  if (!token) {
    throw new Error('Не задан AMOCRM_ACCESS_TOKEN в Script Properties.');
  }

  const baseUrl = getAmoCrmApiBaseUrl_();
  const requests = (paramsList || []).map((params) => {
    const query = amoCrmQuery_(params || {});
    return {
      url: baseUrl + path + (query ? '?' + query : ''),
      method: 'get',
      headers: {
        Authorization: 'Bearer ' + token,
        Accept: 'application/json',
      },
      muteHttpExceptions: true,
    };
  });

  if (!requests.length) return [];
  const responses = UrlFetchApp.fetchAll(requests);
  const result = [];
  responses.forEach((response, index) => {
    const status = response.getResponseCode();
    const text = response.getContentText();
    let parsed = null;
    try {
      parsed = JSON.parse(text);
    } catch (ignore) {
      parsed = null;
    }
    if (status < 200 || status >= 300) {
      if (warnings) {
        const page = paramsList[index] && paramsList[index].page ? paramsList[index].page : index + 1;
        warnings.push('amoCRM: страница ' + page + ' не загрузилась (' + (label || path) + '): HTTP ' + status + ' ' + sanitizeAmoCrmText_(text));
      }
      return;
    }
    result.push(parsed || {});
  });
  return result;
}

function amoCrmLeadRecord_(lead, dictionaries) {
  const leadId = String(lead.id || '').trim();
  const createdAt = amoCrmUnixToIso_(lead.created_at);
  const updatedAt = amoCrmUnixToIso_(lead.updated_at);
  const closedAt = amoCrmUnixToIso_(lead.closed_at);
  const customFields = Array.isArray(lead.custom_fields_values) ? lead.custom_fields_values : [];
  const contacts = lead._embedded && Array.isArray(lead._embedded.contacts) ? lead._embedded.contacts : [];
  const pipelineName = dictionaries && dictionaries.pipelines ? (dictionaries.pipelines[String(lead.pipeline_id || '')] || '') : '';
  const statusName = dictionaries && dictionaries.statuses ? (dictionaries.statuses[String(lead.pipeline_id || '') + ':' + String(lead.status_id || '')] || '') : '';
  const responsibleUserName = dictionaries && dictionaries.users ? (dictionaries.users[String(lead.responsible_user_id || '')] || '') : '';
  const lossReasonId = String(lead.loss_reason_id || '').trim();
  const lossReasonName = salesAmoLossReasonName_(lead);
  const leadWithNames = Object.assign({}, lead, {
    pipeline_name: pipelineName,
    status_name: statusName,
    responsible_user_name: responsibleUserName,
  });
  const normalized = salesNormalizeAmoLead_(leadWithNames, dictionaries || { users: {}, pipelines: {}, statuses: {} }, { monthKey: '0000-00' }) || {};
  const fields = salesAmoFieldMap_(customFields);
  const category = normalized.category || salesAmoField_(fields, ['категория']);
  const isDoubleAB = salesAmoIsDoubleAB_(category);
  return {
    id: 'amocrm-lead-' + leadId,
    leadId: leadId,
    createdAt: createdAt,
    updatedAt: updatedAt,
    closedAt: closedAt,
    name: lead.name || '',
    price: Number(lead.price || 0),
    pipelineId: String(lead.pipeline_id || ''),
    pipelineName: pipelineName,
    statusId: String(lead.status_id || ''),
    statusName: statusName,
    responsibleUserId: String(lead.responsible_user_id || ''),
    responsibleUserName: responsibleUserName,
    city: normalized.city || '',
    managerName: normalized.manager || responsibleUserName || '',
    stageName: normalized.stage || statusName || '',
    typeLabel: normalized.typeLabel || '',
    leadType: normalized.leadType || '',
    createdDate: normalized.createdDate || salesAmoCreatedDate_(lead, fields),
    closedDate: normalized.closedDate || String(closedAt).slice(0, 10),
    isQualified: normalized.isQualified ? 'TRUE' : '',
    isNotQualifiedYet: normalized.isNotQualifiedYet ? 'TRUE' : '',
    isWon: String(lead.status_id || '') === '142' ? 'TRUE' : '',
    isVip: (normalized.isVip || salesNormalizeText_(salesAmoField_(fields, ['вип пакет', 'vip пакет'])) === 'да') ? 'TRUE' : '',
    isDistant: (normalized.isDistant || salesNormalizeText_(salesAmoField_(fields, ['формат'])) === 'онлайн') ? 'TRUE' : '',
    isAB: isDoubleAB ? 'TRUE' : '',
    isDoubleAB: isDoubleAB ? 'TRUE' : '',
    budget: Number(normalized.budget || lead.price || 0) || 0,
    excludeReason: normalized.exclude ? (normalized.excludeReason || 'excluded') : '',
    source: amoCrmLeadSource_(lead, customFields),
    contactIds: contacts.map((contact) => contact.id).filter(Boolean).join(','),
    customFieldsJson: '',
    rawJson: '',
    syncedAt: new Date(),
    category: category,
    lossReasonId: lossReasonId,
    lossReasonName: lossReasonName,
  };
}

function amoCrmLeadRow_(record) {
  return HEADERS.AmoCRM_Raw_Leads.map((header) => record[header] || '');
}

function amoCrmLeadSource_(lead, customFields) {
  const direct = lead.source_name || lead.source || lead.source_id || '';
  if (direct && typeof direct !== 'object') return String(direct);
  const sourceField = (customFields || []).find((field) => {
    const name = String(field.field_name || field.name || '').toLowerCase();
    const code = String(field.field_code || field.code || '').toLowerCase();
    return name.indexOf('источник') >= 0 || name.indexOf('utm') >= 0 || code.indexOf('utm') >= 0 || code.indexOf('source') >= 0;
  });
  if (!sourceField || !Array.isArray(sourceField.values) || !sourceField.values.length) return '';
  return String(sourceField.values.map((item) => item.value || '').filter(Boolean).join(', '));
}

function logAmoCrmSync_(result) {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.amoCrmSyncLog);
  if (!sheet) return;
  sheet.appendRow([
    Utilities.getUuid(),
    result.kind,
    result.fromDate,
    result.toDate,
    result.status,
    result.message,
    Number(result.rows || 0),
    result.updatedAt || new Date(),
  ]);
}

function normalizeAmoCrmDate_(value, fallback) {
  const text = String(value || '').trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : fallback;
}

function normalizeAmoCrmApiDomain_(value) {
  const raw = String(value || CONFIG.amoCrmDefaultApiDomain).trim();
  const withProtocol = raw.indexOf('http') === 0 ? raw : 'https://' + raw;
  return withProtocol.replace(/\/+$/g, '');
}

function getAmoCrmApiBaseUrl_() {
  const properties = PropertiesService.getScriptProperties();
  return normalizeAmoCrmApiDomain_(properties.getProperty(CONFIG.amoCrmApiDomainProperty) || CONFIG.amoCrmDefaultApiDomain);
}

function amoCrmQuery_(params) {
  const parts = [];
  Object.keys(params || {}).forEach((key) => {
    const value = params[key];
    if (value === undefined || value === null || value === '') return;
    parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(value)));
  });
  return parts.join('&');
}

function amoCrmUnixToIso_(value) {
  const timestamp = Number(value || 0);
  if (!timestamp) return '';
  return Utilities.formatDate(new Date(timestamp * 1000), 'GMT', 'yyyy-MM-dd HH:mm:ss');
}

function truncateAmoCrmCell_(value) {
  return String(value || '').slice(0, 45000);
}

function sanitizeAmoCrmText_(text) {
  return String(text || '')
    .replace(/Bearer\s+[A-Za-z0-9._-]+/ig, 'Bearer ***')
    .replace(/access_token["':=\s]+[^"',\s}]+/ig, 'access_token=***')
    .slice(0, 900);
}

function fetchRoistatEndpoint_(method, payload, httpMethod) {
  const properties = PropertiesService.getScriptProperties();
  const apiKey = properties.getProperty(CONFIG.roistatApiKeyProperty);
  const projectId = properties.getProperty(CONFIG.roistatProjectProperty) || CONFIG.roistatDefaultProjectId;
  if (!apiKey) {
    throw new Error('Не задан ROISTAT_API_KEY в Script Properties.');
  }

  const requestMethod = String(httpMethod || 'post').toLowerCase();
  const options = {
    method: requestMethod,
    headers: {
      'Api-key': apiKey,
    },
    muteHttpExceptions: true,
  };
  if (requestMethod !== 'get') {
    options.contentType = 'application/json';
    options.payload = JSON.stringify(payload || {});
  }

  const response = UrlFetchApp.fetch('https://cloud.roistat.com/api/v1/project/' + method + '?project=' + encodeURIComponent(projectId), options);
  const status = response.getResponseCode();
  const text = response.getContentText();
  let parsed = null;
  try {
    parsed = JSON.parse(text);
  } catch (ignore) {
    parsed = null;
  }

  if (status < 200 || status >= 300) {
    throw new Error('Roistat HTTP ' + status + ': ' + sanitizeRoistatText_(text));
  }
  if (parsed && (parsed.status === 'error' || parsed.error)) {
    throw new Error('Roistat error: ' + sanitizeRoistatText_(JSON.stringify(parsed.error || parsed)));
  }

  return parsed || {};
}

function fetchRoistatDictionary_(method) {
  try {
    return fetchRoistatEndpoint_(method, {}, 'post');
  } catch (postError) {
    try {
      return fetchRoistatEndpoint_(method, {}, 'get');
    } catch (getError) {
      throw postError;
    }
  }
}

function safeRoistatDictionary_(method) {
  try {
    return normalizeRoistatDictionary_(fetchRoistatDictionary_(method));
  } catch (ignore) {
    return [];
  }
}

function normalizeRoistatDictionary_(response) {
  const result = [];
  collectRoistatDictionaryItems_(response, result);
  return result
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const name = String(item.name || item.key || item.id || item.metric || item.dimension || item.value || '').trim();
      const title = String(item.title || item.label || item.display_name || item.name_ru || item.description || name).trim();
      if (!name) return null;
      return {
        name: name,
        title: title,
        search: (name + ' ' + title).toLowerCase(),
      };
    })
    .filter(Boolean);
}

function collectRoistatDictionaryItems_(node, result) {
  if (!node) return;
  if (Array.isArray(node)) {
    node.forEach((item) => collectRoistatDictionaryItems_(item, result));
    return;
  }
  if (typeof node !== 'object') return;
  if (node.name || node.key || node.id || node.metric || node.dimension) {
    result.push(node);
  }
  ['data', 'items', 'metrics', 'dimensions', 'list', 'fields'].forEach((key) => {
    if (node[key]) collectRoistatDictionaryItems_(node[key], result);
  });
}

function selectRoistatField_(dictionary, names, titleParts, fallback) {
  const normalizedNames = names.map((name) => String(name).toLowerCase());
  for (let index = 0; index < normalizedNames.length; index += 1) {
    const exact = dictionary.find((item) => item.name.toLowerCase() === normalizedNames[index]);
    if (exact) return exact.name;
  }

  const byTitle = dictionary.find((item) => {
    return titleParts.some((part) => item.search.indexOf(String(part).toLowerCase()) >= 0);
  });
  if (byTitle) return byTitle.name;

  return fallback;
}

function roistatFieldOverride_(name) {
  return String(PropertiesService.getScriptProperties().getProperty(name) || '').trim();
}

function roistatDimensionOverride_(name) {
  return roistatFieldOverride_(name);
}

function extractRoistatDailyRows_(response, fields, range) {
  if (!response || !Array.isArray(response.data)) throw new Error('Roistat: отчет не содержит дневных интервалов. Сохраненные данные не изменены.');
  const dates = {};
  const rows = [];
  response.data.forEach((section) => {
    const startTime = Date.parse(String(section.dateFrom || ''));
    // The report is requested in Moscow time (+0300), even if Roistat returns UTC.
    const date = isFinite(startTime) ? new Date(startTime + 3 * 60 * 60 * 1000).toISOString().slice(0, 10) : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < range.fromDate || date > range.toDate || dates[date] || !Array.isArray(section.items)) {
      throw new Error('Roistat: неверные даты дневных интервалов. Сохраненные данные не изменены.');
    }
    dates[date] = true;
    collectRoistatRows_(section.items, {}, rows, fields, date);
  });
  return rows;
}

function extractRoistatRows_(response, fields, syncDate) {
  const roots = response && response.data && response.data.items
    ? response.data.items
    : response && response.items
      ? response.items
      : Array.isArray(response && response.data)
        ? response.data
        : [];
  const rows = [];
  collectRoistatRows_(roots, {}, rows, fields, syncDate);
  return rows;
}

function collectRoistatRows_(items, inheritedDimensions, rows, fields, syncDate) {
  if (!Array.isArray(items)) return;
  items.forEach((item) => {
    if (!item || typeof item !== 'object') return;
    const dimensions = Object.assign({}, inheritedDimensions, roistatObjectFromSection_(item.dimensions, fields.allDimensions, true));
    fields.allDimensions.forEach((dimension) => {
      if (item[dimension] !== undefined && dimensions[dimension] === undefined) {
        dimensions[dimension] = item[dimension] && item[dimension].title !== undefined ? item[dimension].title : roistatValue_(item[dimension]);
      }
    });
    const metrics = roistatObjectFromSection_(item.metrics, fields.metrics);
    fields.metrics.forEach((metric) => {
      if (item[metric] !== undefined && metrics[metric] === undefined) {
        metrics[metric] = Number(roistatValue_(item[metric]) || 0);
      }
    });

    const children = Array.isArray(item.items) && item.items.length ? item.items : item.children;
    if ((!Array.isArray(children) || !children.length) && Object.keys(metrics).some((metric) => Number(metrics[metric] || 0) !== 0)) {
      rows.push({
        dimensions: dimensions,
        metrics: metrics,
        syncDate: syncDate,
      });
    }

    if (Array.isArray(item.items)) collectRoistatRows_(item.items, dimensions, rows, fields, syncDate);
    if (Array.isArray(item.children)) collectRoistatRows_(item.children, dimensions, rows, fields, syncDate);
  });
}

function roistatObjectFromSection_(section, fieldOrder, preferTitle) {
  const result = {};
  const valueOf = (value) => preferTitle && value && value.title !== undefined && value.title !== '' ? value.title : roistatValue_(value);
  if (!section) return result;
  if (Array.isArray(section)) {
    section.forEach((item, index) => {
      if (item && typeof item === 'object') {
        const name = roistatSectionItemName_(item, fieldOrder[index]);
        if (name) result[name] = valueOf(item);
      } else if (fieldOrder[index]) {
        result[fieldOrder[index]] = roistatValue_(item);
      }
    });
    return result;
  }
  if (typeof section === 'object') {
    Object.keys(section).forEach((key) => {
      result[key] = valueOf(section[key]);
    });
  }
  return result;
}

function roistatSectionItemName_(item, fallback) {
  const direct = item.name || item.key || item.id || item.metric_name || item.dimension_name || item.field || item.code;
  if (direct) return String(direct).trim();

  const nested = item.metric || item.dimension;
  if (nested && typeof nested === 'object') {
    return String(nested.name || nested.key || nested.id || nested.code || nested.value || fallback || '').trim();
  }

  if (nested) return String(nested).trim();
  return String(fallback || '').trim();
}

function roistatValue_(value) {
  if (value && typeof value === 'object') {
    if (value.value !== undefined) return value.value;
    if (value.v !== undefined) return value.v;
    if (value.title !== undefined) return value.title;
    if (value.name !== undefined) return value.name;
  }
  return value;
}

function roistatMetricValue_(row, metricName) {
  if (!metricName) return 0;
  const value = row.metrics[metricName];
  const numeric = Number(String(value || 0).replace(/\s/g, '').replace(',', '.'));
  return isFinite(numeric) ? numeric : 0;
}

function roistatDimensionText_(row) {
  return Object.keys(row.dimensions || {})
    .map((key) => String(row.dimensions[key] || ''))
    .filter(Boolean)
    .join(' ');
}

function normalizeRoistatDateRange_(payload) {
  const fromDate = normalizeRoistatDate_(payload.fromDate || payload.from || payload.date || payload.startDate);
  const toDate = normalizeRoistatDate_(payload.toDate || payload.to || payload.date || payload.endDate || fromDate);
  if (!fromDate || !toDate) {
    throw new Error('Не передан период Roistat.');
  }
  if (fromDate > toDate) {
    throw new Error('Дата начала Roistat позже даты окончания.');
  }
  return { fromDate: fromDate, toDate: toDate };
}

function normalizeRoistatDate_(value) {
  const raw = String(value || '').trim();
  const isoMatch = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) return isoMatch[1] + '-' + isoMatch[2] + '-' + isoMatch[3];
  const ruMatch = raw.match(/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})$/);
  if (ruMatch) {
    const year = ruMatch[3].length === 2 ? '20' + ruMatch[3] : ruMatch[3];
    return year + '-' + ruMatch[2].padStart(2, '0') + '-' + ruMatch[1].padStart(2, '0');
  }
  return raw.length >= 10 ? raw.slice(0, 10) : '';
}

function eachDateInRange_(fromDate, toDate) {
  const result = [];
  const current = new Date(fromDate + 'T00:00:00Z');
  const end = new Date(toDate + 'T00:00:00Z');
  while (current <= end) {
    result.push(Utilities.formatDate(current, 'GMT', 'yyyy-MM-dd'));
    current.setUTCDate(current.getUTCDate() + 1);
  }
  return result;
}

function normalizeRoistatCity_(text) {
  const lower = String(text || '').toLowerCase();
  if (lower.indexOf('спб') >= 0 || lower.indexOf('питер') >= 0 || lower.indexOf('санкт') >= 0 || lower.indexOf('spb') >= 0) return 'СПБ';
  if (lower.indexOf('мск') >= 0 || lower.indexOf('москва') >= 0 || lower.indexOf('moscow') >= 0 || lower.indexOf('msk') >= 0) return 'МСК';
  return '';
}

function isRoistatMessageLead_(text) {
  const lower = String(text || '').toLowerCase();
  return lower.indexOf('сообщ') >= 0 || lower.indexOf('message') >= 0 || lower.indexOf('msg') >= 0;
}

function canonicalRoistatSource_(text, domainValue) {
  const sourceText = String(text || '').trim().toLowerCase();
  if (/нераспозн|неизвест|не определ|unknown|unrecognized|undefined|not set|месс[еэ]ндж|месседж|messeng|telegram|телеграм|whats\s*app|ватсап|вотсап|viber|вайбер|сообщ|message/.test(sourceText)) return ROISTAT_SOURCE_OTHER;
  const lower = String((domainValue || '') + ' ' + (text || '')).toLowerCase();
  const domain = normalizeRoistatDomain_(domainValue);
  if (lower.indexOf('директ') >= 0 || lower.indexOf('yandex.direct') >= 0) return 'Директ';
  if (lower.indexOf('авито') >= 0 || lower.indexOf('avito') >= 0) return 'Авито';
  if (lower.indexOf('вконтакте') >= 0 || /(^|[\s:_-])vk($|[\s:_-])/.test(lower)) return 'ВКонтакте';
  if (lower.indexOf('2gis') >= 0 || lower.indexOf('2гис') >= 0 || lower.indexOf('2 гис') >= 0 || lower.indexOf('link.2gis') >= 0) return '2ГИС';
  if (lower.indexOf('gkart') >= 0 || lower.indexOf('google') >= 0 || lower.indexOf('гугл') >= 0 || /(^|[:_\s-])go($|[:_\s-])/.test(lower)) return 'Гугл Карты';
  if (lower.indexOf('ykart') >= 0 || lower.indexOf('ykar') >= 0 || lower.indexOf('geoadv_maps') >= 0 || /яндекс[.\s]*карт|yandex[.\s]*maps/.test(lower) || /(^|[:_\s-])yk($|[:_\s-])/.test(lower) || /(^|[:_\s-])ya($|[:_\s-])/.test(lower)) return 'Яндекс Карты';
  if (lower.indexOf('seo') >= 0 || lower.indexOf('сео') >= 0 || lower.indexOf('сайт') >= 0) return 'SEO';
  if (lower.indexOf('zoon') >= 0) return 'Zoon';
  if (lower.indexOf('прям') >= 0 || lower.indexOf('direct visits') >= 0) return 'Прямые визиты';
  if (lower.indexOf('кеш') >= 0 || lower.indexOf('кэш') >= 0 || lower.indexOf('cashback') >= 0) return 'Рек/кешбэк';
  if (lower.indexOf('друг') >= 0 || lower.indexOf('other') >= 0) return 'Другие';
  if (domain === 'изи-драйв.рф') return 'Директ';
  return 'Другие';
}

function canonicalRoistatBrand_(domainValue, text) {
  const domain = normalizeRoistatDomain_(domainValue);
  if (domain === 'изи-драйв.рф') return 'изи-драйв.рф';

  const lower = String((domain || '') + ' ' + (text || '')).toLowerCase();
  if (lower.indexOf('рулевой') >= 0 || lower.indexOf('rulevoi') >= 0 || lower.indexOf('rulevoy') >= 0) return 'Рулевой';
  if (lower.indexOf('автодрайв') >= 0 || lower.indexOf('autodrive') >= 0) return 'Автодрайв';
  if (lower.indexOf('изи драйв') >= 0 || lower.indexOf('изи-драйв') >= 0 || lower.indexOf('izidrive') >= 0 || lower.indexOf('easy') >= 0) return 'Изи Драйв';
  if (lower.indexOf('гермес') >= 0 || lower.indexOf('germes') >= 0 || lower.indexOf('hermes') >= 0) return 'Гермес';
  if (lower.indexOf('пора за руль') >= 0 || lower.indexOf('porazaryl') >= 0 || lower.indexOf('pora') >= 0) return 'Пора за руль';
  if (lower.indexOf('академик') >= 0 || lower.indexOf('akadem') >= 0) return 'Академик';
  if (lower.indexOf('безопасность') >= 0 || lower.indexOf('safety') >= 0) return 'Безопасность';
  if (!domain) return '';
  return beautifyDomainBrand_(domain);
}

function normalizeRoistatDomain_(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/.*$/, '')
    .trim();
}

function firstRoistatDomain_(text) {
  const match = String(text || '').toLowerCase().match(/[a-zа-я0-9-]+\.(?:рф|ru|com|net|org)/i);
  return match ? match[0] : '';
}

function beautifyDomainBrand_(domain) {
  return String(domain || '')
    .replace(/\.(рф|ru|com|net|org)$/i, '')
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function mondayOfDate_(dateIso) {
  const date = new Date(dateIso + 'T00:00:00Z');
  const day = date.getUTCDay();
  const diff = day === 0 ? -6 : 1 - day;
  date.setUTCDate(date.getUTCDate() + diff);
  return Utilities.formatDate(date, 'GMT', 'yyyy-MM-dd');
}

function citySlug_(city) {
  return city === 'МСК' ? 'msk' : city === 'СПБ' ? 'spb' : 'all';
}

function slug_(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^a-zа-я0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function roistatResultMessage_(label, updated, skippedRows, warnings) {
  const parts = [label + ': записано строк ' + updated];
  if (skippedRows) parts.push('пропущено строк ' + skippedRows);
  if (warnings && warnings.length) parts.push(unique_(warnings).slice(0, 3).join(' | '));
  return parts.join('. ');
}

function roistatRequestFields_(payload) {
  return 'dimensions=' + (payload.dimensions || []).join(', ') + '; metrics=' + (payload.metrics || []).join(', ');
}

function roistatUserError_(error) {
  const message = sanitizeRoistatText_(error && error.message ? error.message : String(error));
  if (message.indexOf('HTTP 400') >= 0 || message.toLowerCase().indexOf('bad request') >= 0) {
    return 'Roistat вернул Bad Request: запрос собран с полем, которого нет в проекте, или Roistat не принимает формат периода. Проверьте ROISTAT_METRIC_QUALIFIED / ROISTAT_METRIC_REVENUE / ROISTAT_DIMENSION_CITY в Script Properties. Детали: ' + message;
  }
  return message;
}

function sanitizeRoistatText_(text) {
  return String(text || '')
    .replace(/api[-_ ]?key["':=\s]+[^"',\s}]+/ig, 'api-key=***')
    .replace(/token["':=\s]+[^"',\s}]+/ig, 'token=***')
    .slice(0, 900);
}

function logRoistatSync_(result) {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.roistatSyncLog);
  if (!sheet) return;
  sheet.appendRow([
    Utilities.getUuid(),
    result.kind,
    result.fromDate,
    result.toDate,
    result.status,
    result.message,
    Number(result.sourceRows || 0),
    Number(result.brandRows || 0),
    Number(result.skippedRows || 0),
    result.updatedAt || new Date(),
  ]);
}

function createMonth_(payload) {
  const year = Number(payload.year);
  const monthIndex = Number(payload.monthIndex);
  const monthKey = year + '-' + String(monthIndex + 1).padStart(2, '0');
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const label = payload.label || monthLabel_(year, monthIndex);
  const coefficients = getForecastCoefficients_();
  const dailyAverageByCity = normalizePlansByCity_(payload.dailyAverageByCity);
  const hasDailyAverage = hasAnyPlanValue_(dailyAverageByCity);
  const plansByCity = hasDailyAverage
    ? buildMonthlyPlansFromDailyAverage_(year, monthIndex, daysInMonth, dailyAverageByCity, coefficients)
    : normalizePlansByCity_(payload.plansByCity);
  const monthsSheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.months);
  const existing = readObjects_(CONFIG.sheets.months).some((row) => row.monthKey === monthKey);

  if (!existing) {
    monthsSheet.appendRow([
      monthKey,
      label,
      year,
      monthIndex,
      daysInMonth,
      'active',
      new Date(),
    ]);
  }

  upsertMonthPlans_(monthKey, plansByCity);
  ensureDailyRowsForMonth_(monthKey, year, monthIndex, daysInMonth, plansByCity, hasDailyAverage ? dailyAverageByCity : null, coefficients);
  rebuildWeeklySummary_(monthKey);

  return {
    monthKey: monthKey,
    label: label,
    year: year,
    monthIndex: monthIndex,
    daysInMonth: daysInMonth,
    plan: reportPlan_(plansByCity),
    plansByCity: plansByCity,
    status: 'active',
  };
}

function upsertDailyValues_(payload) {
  const rows = Array.isArray(payload.records) ? payload.records : [];
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.daily);
  const existing = readObjects_(CONFIG.sheets.daily);
  const importedUtfIds = new Set(existing.filter((row) => row.channel === 'Новая CRM'
    && String(row.comment || '').indexOf('[CRM_SOURCE=UTF]') >= 0).map((row) => String(row.id)));
  if (rows.some((record) => record.channel === 'Новая CRM' || importedUtfIds.has(String(record.id || '')))) {
    throw new Error('Данные новой CRM можно изменять только проверенным импортом.');
  }
  const rowById = {};
  existing.forEach((row, index) => {
    rowById[row.id] = index + 2;
  });

  rows.forEach((record) => {
    const normalized = normalizeDailyUpdate_(record);
    validateDailyRecord_(normalized);
    const values = dailyRow_(normalized);
    if (rowById[normalized.id]) {
      sheet.getRange(rowById[normalized.id], 1, 1, values.length).setValues([values]);
    } else {
      sheet.appendRow(values);
      rowById[normalized.id] = sheet.getLastRow();
    }
  });

  if (payload.rebuildSummary === true) {
    rebuildWeeklySummary_(payload.monthKey);
  }
  return { updated: rows.length, summaryRebuilt: payload.rebuildSummary === true };
}

function upsertEvent_(payload) {
  const event = payload.event || payload;
  validateEvent_(event);
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.events);
  const existing = readObjects_(CONFIG.sheets.events);
  const rowIndex = existing.findIndex((row) => row.id === event.id);
  const values = eventRow_(event);
  if (rowIndex >= 0) {
    sheet.getRange(rowIndex + 2, 1, 1, values.length).setValues([values]);
  } else {
    sheet.appendRow(values);
  }
  return { id: event.id };
}

function deleteEvent_(payload) {
  const id = String(payload.id || payload.eventId || '');
  if (!id) {
    throw new Error('Не передан id события');
  }

  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.events);
  const existing = readObjects_(CONFIG.sheets.events);
  const rowIndex = existing.findIndex((row) => String(row.id) === id);
  if (rowIndex >= 0) {
    sheet.deleteRow(rowIndex + 2);
  }
  return { id: id, deleted: rowIndex >= 0 };
}

function getForecastCoefficients_() {
  return forecastCoefficientsFromRows_(readObjects_(CONFIG.sheets.coefficients));
}

function updateForecastCoefficients_(payload) {
  const coefficients = normalizeForecastCoefficients_(payload.coefficients || payload);
  writeForecastCoefficients_(coefficients);
  return coefficients;
}

function getWeeklySummary_(payload) {
  return readObjects_(CONFIG.sheets.weekly).filter((row) => row.monthKey === payload.monthKey);
}

function rebuildWeeklySummary_(monthKey) {
  const ss = getWeeklyReportSpreadsheet_();
  const sheet = ss.getSheetByName(CONFIG.sheets.weekly);
  const all = readObjects_(CONFIG.sheets.weekly).filter((row) => row.monthKey !== monthKey);
  const records = readObjects_(CONFIG.sheets.daily).filter((row) => row.month === monthKey);
  const events = readObjects_(CONFIG.sheets.events);
  const metrics = ['Лиды', 'Квалы', 'Продажи'];
  const grouped = {};

  records.forEach((record) => {
    const key = record.week + '|' + record.metric;
    if (!grouped[key]) {
      grouped[key] = { rows: [], dates: [] };
    }
    grouped[key].rows.push(record);
    grouped[key].dates.push(record.date);
  });

  const summary = Object.keys(grouped).map((key) => {
    const parts = key.split('|');
    const week = Number(parts[0]);
    const metric = parts[1];
    const rows = grouped[key].rows;
    const dates = unique_(grouped[key].dates).sort();
    const dailyTotals = dates.map((date) => {
      return sum_(rows.filter((row) => row.date === date), 'fact');
    });
    const nonZeroDailyTotals = dailyTotals.filter(Boolean);
    const weekEvents = events.filter((event) => rangesOverlap_(dates[0], dates[dates.length - 1], event.startDate, event.endDate));
    return [
      monthKey,
      week,
      dates[0],
      dates[dates.length - 1],
      metric,
      sum_(rows, 'plan'),
      sum_(rows, 'fact'),
      sum_(rows, 'omQualified'),
      sum_(rows, 'forecast'),
      dailyTotals[0] || 0,
      nonZeroDailyTotals.length ? Math.min.apply(null, nonZeroDailyTotals) : 0,
      dailyTotals[dailyTotals.length - 1] || 0,
      Math.max.apply(null, dailyTotals),
      weekEvents.map((event) => event.title).join(', '),
      new Date(),
    ];
  });

  sheet.clearContents();
  sheet.getRange(1, 1, 1, HEADERS.Weekly_Summary.length).setValues([HEADERS.Weekly_Summary]);
  const rows = all.map((row) => HEADERS.Weekly_Summary.map((header) => row[header] || ''));
  const next = rows.concat(summary);
  if (next.length) {
    sheet.getRange(2, 1, next.length, HEADERS.Weekly_Summary.length).setValues(next);
  }
}

function readObjects_(sheetName) {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(sheetName);
  if (!sheet || sheet.getLastRow() < 2) return [];
  const values = sheet.getRange(1, 1, sheet.getLastRow(), sheet.getLastColumn()).getValues();
  const headers = values.shift();
  return values
    .filter((row) => row.some((cell) => cell !== ''))
    .map((row) => {
      const object = {};
      headers.forEach((header, index) => {
        object[header] = row[index];
      });
      if (object.monthKey !== undefined) {
        object.monthKey = normalizeMonthKey_(object.monthKey, object.year, object.monthIndex);
      }
      if (object.month !== undefined) {
        object.month = normalizeMonthKey_(object.month);
      }
      if (object.date !== undefined) {
        object.date = stringifyDate_(object.date);
      }
      if (object.startDate !== undefined) {
        object.startDate = stringifyDate_(object.startDate);
      }
      if (object.endDate !== undefined) {
        object.endDate = stringifyDate_(object.endDate);
      }
      if (object.weekStart !== undefined) {
        object.weekStart = stringifyDate_(object.weekStart);
      }
      return object;
    });
}

function upsertRowsById_(sheetName, headers, records, mapRow) {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(sheetName);
  const rowsById = readRowNumbersById_(sheet, headers);
  const duplicateRows = [];
  Object.keys(rowsById).forEach((id) => {
    const rows = rowsById[id];
    if (rows.length < 2) return;
    duplicateRows.push.apply(duplicateRows, rows.slice(1));
  });
  const rowById = {};
  if (duplicateRows.length) {
    unique_(duplicateRows).sort((a, b) => b - a).forEach((rowNumber) => sheet.deleteRow(rowNumber));
    const refreshedRowsById = readRowNumbersById_(sheet, headers);
    Object.keys(refreshedRowsById).forEach((id) => {
      rowById[id] = refreshedRowsById[id][0];
    });
  } else {
    Object.keys(rowsById).forEach((id) => {
      rowById[id] = rowsById[id][0];
    });
  }

  const updates = {};
  const additions = new Map();
  records.forEach((record) => {
    const values = mapRow(record);
    const id = values[0];
    if (rowById[id]) {
      updates[rowById[id]] = values;
    } else {
      additions.set(id, values);
    }
  });

  const rowNumbers = Object.keys(updates).map(Number).sort((a, b) => a - b);
  for (let index = 0; index < rowNumbers.length;) {
    const start = rowNumbers[index];
    const values = [updates[start]];
    index += 1;
    while (index < rowNumbers.length && rowNumbers[index] === start + values.length) {
      values.push(updates[rowNumbers[index]]);
      index += 1;
    }
    sheet.getRange(start, 1, values.length, headers.length).setValues(values);
  }
  if (additions.size) {
    const values = Array.from(additions.values());
    const start = sheet.getLastRow() + 1;
    const requiredRows = start + values.length - 1;
    if (requiredRows > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), requiredRows - sheet.getMaxRows());
    sheet.getRange(start, 1, values.length, headers.length).setValues(values);
  }

  return { updated: records.length };
}

function readRowNumbersById_(sheet, headers) {
  const rowsById = {};
  if (!sheet || sheet.getLastRow() < 2) return rowsById;
  const headerValues = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), headers.length)).getValues()[0];
  const idColumn = Math.max(1, headerValues.map((header) => String(header || '').trim()).indexOf('id') + 1);
  const ids = sheet.getRange(2, idColumn, sheet.getLastRow() - 1, 1).getValues();
  ids.forEach((row, index) => {
    const id = String(row[0] || '').trim();
    if (!id) return;
    if (!rowsById[id]) rowsById[id] = [];
    rowsById[id].push(index + 2);
  });
  return rowsById;
}

function dailyRow_(record) {
  return [
    record.id,
    record.date,
    normalizeMonthKey_(record.month || String(record.date).slice(0, 7)),
    record.week || weekOfMonth_(record.date),
    record.city,
    record.channel || '',
    record.metric,
    Number(record.plan || 0),
    Number(record.fact || 0),
    Number(record.forecast || 0),
    record.comment || '',
    new Date(),
    Number(record.recommendations || 0),
    record.metric === 'Квалы' ? Number(record.omQualified || 0) : 0,
    record.metric === 'Продажи' ? optionalSalesCount_(record.trafficSales) : '',
    record.metric === 'Продажи' ? optionalSalesCount_(record.paidSales) : '',
    record.metric === 'Лиды' ? optionalSalesCount_(record.omLeads) : '',
  ];
}

/** Blank means unavailable; zero is an observed derived count. */
function optionalSalesCount_(value) {
  if (value === undefined || value === null || String(value).trim() === '') return '';
  const count = Number(value);
  if (!Number.isSafeInteger(count) || count < 0) throw new Error('Некорректное сохранённое число.');
  return count;
}

function eventRow_(event) {
  const leadSource = normalizeLeadSource_(event.leadSource || parseLeadSourceFromDescription_(event.description || ''));
  return [
    event.id || Utilities.getUuid(),
    event.startDate,
    event.endDate,
    event.title,
    event.type,
    event.group || eventGroupByType_(event.type),
    event.source || 'manual',
    event.expectedEffect,
    event.actualEffect,
    Number(event.importance || 2),
    event.city || 'все',
    event.metric || 'все',
    stripLeadSourceFromDescription_(event.description || ''),
    new Date(),
    leadSource,
  ];
}

function brandPerformanceRow_(record) {
  const weekStart = stringifyDate_(record.weekStart);
  const monthKey = normalizeMonthKey_(record.monthKey || String(weekStart).slice(0, 7));
  const leads = Number(record.leads || 0);
  const qualified = Number(record.qualified || record.kval || record.ql || 0);
  const sales = Number(record.sales || 0);
  const revenue = Number(record.revenue || 0);
  const actualRevenue = Number(record.actualRevenue || record.factRevenue || revenue || 0);
  const budget = Number(record.budget || 0);
  const roas = Number(record.roas || (budget > 0 ? revenue / budget : 0));
  const roasFact = Number(record.roasFact || (budget > 0 ? actualRevenue / budget : 0));
  return [
    record.id || [weekStart, record.city, record.brand, record.source || 'Все источники'].join('|'),
    weekStart,
    monthKey,
    record.city,
    record.brand,
    record.domain || '',
    record.source || 'Все источники',
    leads,
    qualified,
    sales,
    revenue,
    budget,
    roas,
    roasFact,
    Number(record.cpl || (leads > 0 ? budget / leads : 0)),
    Number(record.cpql || (qualified > 0 ? budget / qualified : 0)),
    Number(record.saleCost || (sales > 0 ? budget / sales : 0)),
    Number(record.avgCheck || (sales > 0 ? revenue / sales : 0)),
    new Date(),
    actualRevenue,
  ];
}

function brandBranchRow_(record) {
  const weekStart = stringifyDate_(record.weekStart);
  const monthKey = normalizeMonthKey_(record.monthKey || String(weekStart).slice(0, 7));
  return [
    record.id || [weekStart, record.city, record.platform, record.brand].join('|'),
    weekStart,
    monthKey,
    record.city,
    record.platform,
    record.brand,
    record.rawBrand || record.brand,
    Number(record.branches || 0),
    new Date(),
  ];
}

function decorateMonthConfig_(month, plans) {
  if (!month) return null;
  const monthKey = normalizeMonthKey_(month.monthKey, month.year, month.monthIndex);
  const monthPlans = plans.filter((row) => row.monthKey === monthKey);
  const plansByCity = plansByCityFromRows_(monthPlans);
  const config = {
    monthKey: monthKey,
    label: month.label,
    year: Number(month.year || 0),
    monthIndex: Number(month.monthIndex || 0),
    daysInMonth: Number(month.daysInMonth || 0),
    plan: reportPlan_(plansByCity),
    plansByCity: plansByCity,
    status: month.status || 'active',
  };
  if (typeof readMonthlyQualificationAdjustment_ === 'function') {
    const adjustment = readMonthlyQualificationAdjustment_(monthKey);
    if (adjustment) config.qualificationAdjustment = adjustment;
  }
  return config;
}

function upsertMonthPlans_(monthKey, plansByCity) {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.plans);
  const existing = readObjects_(CONFIG.sheets.plans);
  const rowByKey = {};
  existing.forEach((row, index) => {
    rowByKey[row.monthKey + '|' + row.city + '|' + row.metric] = index + 2;
  });

  ['МСК', 'СПБ', 'сообщения'].forEach((city) => {
    ['Лиды', 'Квалы', 'Продажи'].forEach((metric) => {
      const values = [monthKey, city, metric, Number(plansByCity[city][metric] || 0), new Date()];
      const key = monthKey + '|' + city + '|' + metric;
      if (rowByKey[key]) {
        sheet.getRange(rowByKey[key], 1, 1, values.length).setValues([values]);
      } else {
        sheet.appendRow(values);
      }
    });
  });
}

function ensureDailyRowsForMonth_(monthKey, year, monthIndex, daysInMonth, plansByCity, dailyAverageByCity, coefficients) {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.daily);
  const existing = readObjects_(CONFIG.sheets.daily);
  const rowById = {};
  const currentById = {};
  existing.forEach((row, index) => {
    rowById[row.id] = index + 2;
    currentById[row.id] = row;
  });

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = Utilities.formatDate(new Date(year, monthIndex, day), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    ['МСК', 'СПБ', 'сообщения'].forEach((city) => {
      ['Лиды', 'Квалы', 'Продажи'].forEach((metric) => {
        const id = date + '-' + city + '-' + metric;
        const plan = dailyAverageByCity
          ? Math.round(Number(dailyAverageByCity[city][metric] || 0) * coefficientForCityMetric_(city, metric, date, coefficients))
          : distributeMonthlyPlan_(plansByCity[city][metric], day, daysInMonth);
        const current = currentById[id] || {};
        const values = dailyRow_({
          id: id,
          date: date,
          month: monthKey,
          week: weekOfMonth_(date),
          city: city,
          channel: city === 'сообщения' ? 'Сообщения' : 'Город',
          metric: metric,
          plan: plan,
          fact: current.fact || 0,
          forecast: plan,
          comment: current.comment || '',
          recommendations: current.recommendations || 0,
          omQualified: metric === 'Квалы' ? Number(current.omQualified || 0) : 0,
          trafficSales: optionalSalesCount_(current.trafficSales),
          paidSales: optionalSalesCount_(current.paidSales),
          omLeads: metric === 'Лиды' ? optionalSalesCount_(current.omLeads) : '',
        });
        if (rowById[id]) {
          sheet.getRange(rowById[id], 1, 1, values.length).setValues([values]);
        } else {
          sheet.appendRow(values);
        }
      });
    });
  }
}

function normalizeDailyUpdate_(record) {
  const date = record.date;
  const city = record.city;
  const metric = record.metric;
  const channel = record.channel || defaultDailyChannel_(city);
  if (channel === 'Новая CRM') throw new Error('Данные новой CRM можно изменять только проверенным импортом.');
  const separateManual = (city === 'МСК' || city === 'СПБ') && channel === 'Ручная корректировка';
  const manualId = separateManual ? dailyRecordId_(date, city, metric, channel) : '';
  if (separateManual && record.id && record.id !== manualId) throw new Error('Ручная корректировка должна иметь отдельный идентификатор даты, города и метрики.');
  const current = findDailyRecord_(date, city, metric, channel);
  return {
    id: record.id || dailyRecordId_(date, city, metric, channel),
    date: date,
    month: record.month || String(date).slice(0, 7),
    week: record.week || weekOfMonth_(date),
    city: city,
    channel: channel,
    metric: metric,
    plan: record.plan !== undefined ? record.plan : (current ? current.plan : 0),
    fact: record.fact !== undefined ? record.fact : (current ? current.fact : 0),
    forecast: record.forecast !== undefined ? record.forecast : (current ? current.forecast : 0),
    comment: record.comment !== undefined ? record.comment : (current ? current.comment : ''),
    recommendations: record.recommendations !== undefined ? record.recommendations : (current ? current.recommendations : 0),
    omQualified: metric === 'Квалы' ? (record.omQualified !== undefined ? record.omQualified : (current ? current.omQualified : 0)) : 0,
    trafficSales: current ? optionalSalesCount_(current.trafficSales) : '',
    paidSales: current ? optionalSalesCount_(current.paidSales) : '',
    omLeads: metric === 'Лиды' && current ? optionalSalesCount_(current.omLeads) : '',
  };
}

function findDailyRecord_(date, city, metric, channel) {
  return readObjects_(CONFIG.sheets.daily).find((row) => {
    if (row.date !== date || row.city !== city || row.metric !== metric) return false;
    if (city === 'источники') return String(row.channel || '') === String(channel || '');
    const importedUtf = (city === 'МСК' || city === 'СПБ') && row.channel === 'Новая CRM'
      && String(row.comment || '').indexOf('[CRM_SOURCE=UTF]') >= 0;
    if (channel === 'Новая CRM' || importedUtf) return channel === 'Новая CRM' && importedUtf;
    if (city === 'МСК' || city === 'СПБ') return (row.channel === 'Ручная корректировка') === (channel === 'Ручная корректировка');
    return true;
  });
}

function dailyRecordId_(date, city, metric, channel) {
  if ((city === 'источники' && channel) || ((city === 'МСК' || city === 'СПБ') && channel === 'Ручная корректировка')) {
    return date + '-' + city + '-' + channel + '-' + metric;
  }
  return date + '-' + city + '-' + metric;
}

function defaultDailyChannel_(city) {
  if (city === 'сообщения') return 'Сообщения';
  if (city === 'источники') return 'Источник';
  return 'Город';
}

function normalizeDailyForClient_(record) {
  return {
    id: record.id,
    date: stringifyDate_(record.date),
    city: record.city,
    channel: record.channel,
    metric: record.metric,
    plan: Number(record.plan || 0),
    fact: Number(record.fact || 0),
    forecast: Number(record.forecast || 0),
    recommendations: Number(record.recommendations || 0),
    omQualified: record.metric === 'Квалы' ? Number(record.omQualified || 0) : 0,
    trafficSales: optionalSalesCount_(record.trafficSales) === '' ? undefined : optionalSalesCount_(record.trafficSales),
    paidSales: optionalSalesCount_(record.paidSales) === '' ? undefined : optionalSalesCount_(record.paidSales),
    omLeads: record.metric === 'Лиды' && optionalSalesCount_(record.omLeads) !== '' ? optionalSalesCount_(record.omLeads) : undefined,
    comment: record.comment || '',
  };
}

function normalizeEventForClient_(event) {
  return {
    id: event.id,
    startDate: stringifyDate_(event.startDate),
    endDate: stringifyDate_(event.endDate),
    title: event.title,
    type: event.type,
    group: event.group || eventGroupByType_(event.type),
    source: event.source || 'google_sheets',
    expectedEffect: event.expectedEffect,
    actualEffect: event.actualEffect,
    importance: Number(event.importance || 2),
    city: event.city || 'все',
    metric: event.metric || 'все',
    leadSource: normalizeLeadSource_(event.leadSource || parseLeadSourceFromDescription_(event.description || '')),
    description: stripLeadSourceFromDescription_(event.description || ''),
  };
}

function normalizePlansByCity_(plansByCity) {
  const result = {};
  ['МСК', 'СПБ', 'сообщения'].forEach((city) => {
    result[city] = {};
    ['Лиды', 'Квалы', 'Продажи'].forEach((metric) => {
      result[city][metric] = Number(plansByCity && plansByCity[city] ? plansByCity[city][metric] || 0 : 0);
    });
  });
  return result;
}

function plansByCityFromRows_(rows) {
  const result = normalizePlansByCity_({});
  rows.forEach((row) => {
    if (result[row.city] && result[row.city][row.metric] !== undefined) {
      result[row.city][row.metric] = Number(row.plan || 0);
    }
  });
  return result;
}

function defaultForecastCoefficients_() {
  const result = {};
  FORECAST_CITIES.forEach((city) => {
    result[city] = {};
    FORECAST_METRICS.forEach((metric) => {
      result[city][metric] = {};
      FORECAST_WEEKDAYS.forEach((weekday) => {
        result[city][metric][weekday.key] = weekday.defaultValue;
      });
    });
  });
  return result;
}

function forecastCoefficientsFromRows_(rows) {
  const result = defaultForecastCoefficients_();
  rows.forEach((row) => {
    const city = row.city;
    const metric = row.metric;
    const weekday = row.weekday;
    const value = Number(row.coefficient);
    if (
      result[city] &&
      result[city][metric] &&
      result[city][metric][weekday] !== undefined &&
      isFinite(value) &&
      value >= 0
    ) {
      result[city][metric][weekday] = value;
    }
  });
  return result;
}

function normalizeForecastCoefficients_(value) {
  const result = defaultForecastCoefficients_();
  if (!value || typeof value !== 'object') return result;

  FORECAST_CITIES.forEach((city) => {
    FORECAST_METRICS.forEach((metric) => {
      FORECAST_WEEKDAYS.forEach((weekday) => {
        const raw = value[city] && value[city][metric] ? value[city][metric][weekday.key] : undefined;
        const numeric = Number(raw);
        if (isFinite(numeric) && numeric >= 0) {
          result[city][metric][weekday.key] = numeric;
        }
      });
    });
  });
  return result;
}

function writeForecastCoefficients_(coefficients) {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName(CONFIG.sheets.coefficients);
  const headers = HEADERS.Forecast_Coefficients;
  const rows = [];
  FORECAST_CITIES.forEach((city) => {
    FORECAST_METRICS.forEach((metric) => {
      FORECAST_WEEKDAYS.forEach((weekday) => {
        rows.push([city, metric, weekday.key, Number(coefficients[city][metric][weekday.key] || 0), new Date()]);
      });
    });
  });

  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.setFrozenRows(1);
  if (rows.length) {
    sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
  }
  sheet.autoResizeColumns(1, headers.length);
}

function buildMonthlyPlansFromDailyAverage_(year, monthIndex, daysInMonth, dailyAverageByCity, coefficients) {
  const result = normalizePlansByCity_({});
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = Utilities.formatDate(new Date(year, monthIndex, day), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    FORECAST_CITIES.forEach((city) => {
      FORECAST_METRICS.forEach((metric) => {
        result[city][metric] += Math.round(Number(dailyAverageByCity[city][metric] || 0) * coefficientForCityMetric_(city, metric, date, coefficients));
      });
    });
  }
  return result;
}

function hasAnyPlanValue_(plansByCity) {
  return FORECAST_CITIES.some((city) => {
    return FORECAST_METRICS.some((metric) => Number(plansByCity[city][metric] || 0) > 0);
  });
}

function coefficientForCityMetric_(city, metric, dateIso, coefficients) {
  const weekday = weekdayCoefficientKey_(dateIso);
  const defaults = defaultForecastCoefficients_();
  return Number(
    coefficients &&
    coefficients[city] &&
    coefficients[city][metric] &&
    coefficients[city][metric][weekday] !== undefined
      ? coefficients[city][metric][weekday]
      : defaults[city] && defaults[city][metric] && defaults[city][metric][weekday] !== undefined
        ? defaults[city][metric][weekday]
        : 1,
  );
}

function weekdayCoefficientKey_(dateIso) {
  const dayIndex = new Date(dateIso + 'T00:00:00Z').getUTCDay();
  const weekday = FORECAST_WEEKDAYS.find((item) => item.dayIndex === dayIndex);
  return weekday ? weekday.key : 'mon';
}

function reportPlan_(plansByCity) {
  const plan = {};
  ['Лиды', 'Квалы', 'Продажи'].forEach((metric) => {
    plan[metric] = Number(plansByCity['МСК'][metric] || 0) + Number(plansByCity['СПБ'][metric] || 0);
  });
  return plan;
}

function distributeMonthlyPlan_(total, day, daysInMonth) {
  const safeTotal = Math.max(0, Math.round(Number(total || 0)));
  const base = Math.floor(safeTotal / daysInMonth);
  const remainder = safeTotal - base * daysInMonth;
  return base + (day <= remainder ? 1 : 0);
}

function monthLabel_(year, monthIndex) {
  const labels = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  return labels[monthIndex] + ' ' + year;
}

function stringifyDate_(value) {
  if (Object.prototype.toString.call(value) === '[object Date]') {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }
  return String(value).slice(0, 10);
}

function normalizeMonthKey_(value, year, monthIndex) {
  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM');
  }

  const raw = String(value || '').trim();
  const isoMatch = raw.match(/^(\d{4})-(\d{2})/);
  if (isoMatch) {
    return isoMatch[1] + '-' + isoMatch[2];
  }

  const numericYear = Number(year);
  const numericMonthIndex = Number(monthIndex);
  if (isFinite(numericYear) && isFinite(numericMonthIndex)) {
    return numericYear + '-' + String(numericMonthIndex + 1).padStart(2, '0');
  }

  return raw;
}

function eventGroupByType_(type) {
  return ['рекламные изменения', 'техработы', 'продуктовые изменения', 'прочее'].indexOf(type) >= 0 ? 'internal' : 'external';
}

function normalizeLeadSource_(value) {
  const normalized = String(value || '').trim().replace(/\s+/g, ' ');
  if (!normalized || normalized === '__none__') return '';
  if (normalized.toLowerCase() === 'другое') return 'другое';
  return normalized;
}

function parseLeadSourceFromDescription_(description) {
  const match = String(description || '').match(/\[LEAD_SOURCE=([^\]]+)\]/i);
  return match ? match[1] : '';
}

function stripLeadSourceFromDescription_(description) {
  return String(description || '').replace(/\[LEAD_SOURCE=([^\]]+)\]/i, '').trim();
}

function validateDailyRecord_(record) {
  ['id', 'date', 'city', 'metric'].forEach((field) => {
    if (!record[field]) throw new Error('Нет поля дневной записи: ' + field);
  });
  ['plan', 'fact', 'forecast', 'recommendations', 'omQualified'].forEach((field) => {
    if (Number(record[field] || 0) < 0) throw new Error('Метрика не может быть отрицательной: ' + field);
  });
}

function validateEvent_(event) {
  ['startDate', 'endDate', 'title', 'type', 'expectedEffect', 'actualEffect'].forEach((field) => {
    if (!event[field]) throw new Error('Нет поля события: ' + field);
  });
  if (event.startDate > event.endDate) throw new Error('Дата начала события позже даты окончания');
}

function weekOfMonth_(dateIso) {
  const date = new Date(dateIso);
  const first = new Date(date.getFullYear(), date.getMonth(), 1);
  const firstMondayOffset = (first.getDay() + 6) % 7;
  return Math.floor((date.getDate() + firstMondayOffset - 1) / 7) + 1;
}

function sum_(rows, field) {
  if (field === 'fact') {
    return rows.reduce((total, row) => total + Math.max(0, Number(row.fact || 0) - (salesAmoUsesAllLeads_(row) ? 0 : Number(row.recommendations || 0))), 0);
  }
  if (field === 'recommendations') {
    return rows.reduce((total, row) => total + Number(row.recommendations || 0), 0);
  }
  if (field === 'omQualified') {
    return rows.reduce((total, row) => total + (row.metric === 'Квалы' ? Number(row.omQualified || 0) : 0), 0);
  }
  return rows.reduce((total, row) => total + Number(row[field] || 0), 0);
}

function unique_(values) {
  return values.filter((value, index) => values.indexOf(value) === index);
}

function roundNumber_(value, precision) {
  const multiplier = Math.pow(10, Number(precision || 0));
  return Math.round(Number(value || 0) * multiplier) / multiplier;
}

function uniqueJson_(values) {
  const seen = {};
  return values.filter((value) => {
    const key = JSON.stringify(value && value.payload ? value.payload : value);
    if (seen[key]) return false;
    seen[key] = true;
    return true;
  });
}

function rangesOverlap_(aStart, aEnd, bStart, bEnd) {
  return String(aStart) <= String(bEnd) && String(bStart) <= String(aEnd);
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
