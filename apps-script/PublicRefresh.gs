const REPORT_REFRESH_STATE_PROPERTY = 'REPORT_REFRESH_STATE';
const REPORT_REFRESH_LEASE_MS = 8 * 60 * 1000;
const REPORT_REFRESH_COOLDOWN_MS = 60 * 1000;
const PUBLIC_REPORT_REFRESH_ACTIONS = ['syncAmoCrmLeads', 'syncPsSales', 'syncWordstatDemand', 'syncDemandOutcomes', 'syncLeadConversion'];

/** Visitors may re-import fixed sources, never provide facts, plans, settings or credentials. */
function refreshReportData_(request) {
  const prepared = preparePublicReportRefresh_(request);
  return withReportRefreshLease_(prepared.action, prepared.payload, () => {
    if (prepared.action === 'syncAmoCrmLeads' || prepared.action === 'syncPsSales') ensureServiceSheets_();
    switch (prepared.action) {
      case 'syncAmoCrmLeads': return syncAmoCrmLeads_(prepared.payload);
      case 'syncPsSales': return syncMainPsSales_(prepared.payload);
      // Fix the source even if an administrator changes the source-type property mid-request.
      case 'syncWordstatDemand': return wordstatSheetDemand_(true);
      case 'syncDemandOutcomes': return syncDemandOutcomes_(prepared.payload);
      case 'syncLeadConversion': return syncLeadConversion_(prepared.payload);
    }
  });
}

function publicRefreshObject_(value, keys) {
  if (!value || Object.prototype.toString.call(value) !== '[object Object]'
    || Object.keys(value).some((key) => keys.indexOf(key) < 0)) {
    throw new Error('Обновление: переданы недопустимые параметры.');
  }
}

function preparePublicReportRefresh_(request) {
  publicRefreshObject_(request, ['action', 'payload']);
  const action = request.action;
  if (typeof action !== 'string' || PUBLIC_REPORT_REFRESH_ACTIONS.indexOf(action) < 0) {
    throw new Error('Это действие недоступно для общего обновления отчёта.');
  }
  const payload = request.payload === undefined ? {} : request.payload;
  if (action === 'syncWordstatDemand') {
    publicRefreshObject_(payload, []);
    if (wordstatSourceType_() !== 'sheet') throw new Error('Спрос: общее обновление доступно только из подключённой таблицы.');
    return { action: action, payload: {} };
  }
  if (action === 'syncDemandOutcomes') {
    publicRefreshObject_(payload, ['includeExamGroups']);
    if (payload.includeExamGroups !== undefined && typeof payload.includeExamGroups !== 'boolean') {
      throw new Error('Обновление: некорректный выбор таблиц спроса.');
    }
    return { action: action, payload: { includeExamGroups: true } };
  }

  publicRefreshObject_(payload, ['fromDate', 'toDate']);
  const from = publicRefreshDate_(payload.fromDate);
  const to = publicRefreshDate_(payload.toDate);
  const today = Utilities.formatDate(new Date(), 'Europe/Moscow', 'yyyy-MM-dd');
  if (from > to || payload.toDate > today) throw new Error('Обновление: период должен завершаться не позднее сегодняшнего дня по Москве.');
  if (action === 'syncAmoCrmLeads' && to - from > 86400000) {
    throw new Error('amoCRM: один запрос обновления может содержать не более двух дней.');
  }
  const firstMonth = payload.fromDate.slice(0, 7), lastMonth = payload.toDate.slice(0, 7);
  if (action !== 'syncAmoCrmLeads' && firstMonth !== lastMonth) {
    throw new Error('Обновление: выберите период внутри одного настроенного месяца.');
  }
  const configured = readObjects_(CONFIG.sheets.months);
  if (![firstMonth, lastMonth].every((month) => configured.some((row) => row.monthKey === month))) {
    throw new Error('Обновление: выбранный месяц ещё не настроен в отчёте.');
  }
  return { action: action, payload: { fromDate: payload.fromDate, toDate: payload.toDate } };
}

function publicRefreshDate_(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Обновление: дата должна быть в формате ГГГГ-ММ-ДД.');
  const timestamp = Date.parse(value + 'T00:00:00Z');
  if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== value) {
    throw new Error('Обновление: указана несуществующая календарная дата.');
  }
  return timestamp;
}

/** Protected legacy imports participate in the same lease as visitor imports. */
function reportRefreshNeedsLease_(action, payload) {
  if (PUBLIC_REPORT_REFRESH_ACTIONS.indexOf(action) >= 0
    || ['syncRoistatSources', 'syncRoistatBrands', 'syncYandexMetrikaBrandSources', 'refreshRoistatFields'].indexOf(action) >= 0) return true;
  return action === 'syncAmoCrmMonth' && ['stage', 'finalize', 'recalculate', 'applyFilterFacts'].indexOf((payload || {}).phase) >= 0;
}

function reportRefreshCanonicalJson_(value) {
  if (Array.isArray(value)) return '[' + value.map(reportRefreshCanonicalJson_).join(',') + ']';
  if (value && typeof value === 'object') {
    return '{' + Object.keys(value).sort().map((key) => JSON.stringify(key) + ':' + reportRefreshCanonicalJson_(value[key])).join(',') + '}';
  }
  return JSON.stringify(value);
}

function reportRefreshKey_(action, payload) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,
    action + ':' + reportRefreshCanonicalJson_(payload || {}), Utilities.Charset.UTF_8);
  return bytes.map((value) => ('0' + (value & 255).toString(16)).slice(-2)).join('');
}

function reportRefreshReadState_(properties, now) {
  const text = properties.getProperty(REPORT_REFRESH_STATE_PROPERTY);
  let state;
  try {
    state = text ? JSON.parse(text) : { lease: null, completed: {} };
    if (!state || typeof state !== 'object' || Array.isArray(state)
      || !state.completed || typeof state.completed !== 'object' || Array.isArray(state.completed)
      || (state.lease && (typeof state.lease.id !== 'string' || !Number.isFinite(state.lease.expiresAt)))) throw new Error('invalid state');
  } catch (error) {
    throw new Error('Обновление временно недоступно: не удалось проверить состояние импорта.');
  }
  const completed = {};
  Object.keys(state.completed).filter((key) => /^[a-f0-9]{64}$/.test(key)
    && Number.isFinite(state.completed[key]) && state.completed[key] <= now
    && now - state.completed[key] < REPORT_REFRESH_COOLDOWN_MS)
    .sort((left, right) => state.completed[right] - state.completed[left]).slice(0, 32)
    .forEach((key) => { completed[key] = state.completed[key]; });
  return { lease: state.lease || null, completed: completed };
}

function reportRefreshAcquire_(key) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) throw new Error('Обновление уже выполняется. Дождитесь завершения и повторите.');
  try {
    const properties = PropertiesService.getScriptProperties(), now = new Date().getTime();
    const state = reportRefreshReadState_(properties, now);
    if (state.lease && state.lease.expiresAt > now) throw new Error('Обновление уже выполняется. Дождитесь завершения и повторите.');
    if (key && state.completed[key] !== undefined) {
      const seconds = Math.ceil((REPORT_REFRESH_COOLDOWN_MS - now + state.completed[key]) / 1000);
      throw new Error('Этот период уже обновлён. Повторите через ' + seconds + ' секунд.');
    }
    const id = Utilities.getUuid();
    state.lease = { id: id, expiresAt: now + REPORT_REFRESH_LEASE_MS };
    properties.setProperty(REPORT_REFRESH_STATE_PROPERTY, JSON.stringify(state));
    return id;
  } finally {
    lock.releaseLock();
  }
}

function reportRefreshFinish_(id, key, success) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) throw new Error('Не удалось подтвердить завершение обновления. Сохранённые данные доступны после перечитывания.');
  try {
    const properties = PropertiesService.getScriptProperties(), now = new Date().getTime();
    const state = reportRefreshReadState_(properties, now);
    // An expired execution may never release a newer execution's lease.
    if (!state.lease || state.lease.id !== id) return;
    state.lease = null;
    if (success && key) state.completed[key] = now;
    properties.setProperty(REPORT_REFRESH_STATE_PROPERTY, JSON.stringify(state));
  } finally {
    lock.releaseLock();
  }
}

function withReportRefreshLease_(action, payload, handler) {
  // Monthly stage/finalize retries keep their existing idempotent responses.
  const key = action === 'syncAmoCrmMonth' ? '' : reportRefreshKey_(action, payload);
  const id = reportRefreshAcquire_(key);
  let success = false;
  try {
    const result = handler();
    success = Boolean(result) && result.status !== 'error';
    return result;
  } finally {
    reportRefreshFinish_(id, key, success);
  }
}
