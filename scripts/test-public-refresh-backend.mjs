import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const directory = new URL('../apps-script/', import.meta.url);
const source = readdirSync(directory).filter(name => name.endsWith('.gs'))
  .map(name => readFileSync(new URL(name, directory), 'utf8')).join('\n');
const clone = value => JSON.parse(JSON.stringify(value));
const range = (fromDate = '2026-11-29', toDate = '2026-11-30') => ({ fromDate, toDate });

function fixture(options = {}) {
  let now = Date.parse(options.now || '2026-11-30T06:00:00Z');
  let locked = false;
  let serial = 0;
  const properties = new Map(options.properties || []);
  const state = { calls: [], setup: 0, monthReads: 0, propertyWrites: 0, locks: 0, releases: 0 };
  class Clock extends Date {
    constructor(...args) { super(...(args.length ? args : [now])); }
    static now() { return now; }
  }
  const api = runInNewContext(`${source}
    ensureServiceSheets_ = () => setup();
    readObjects_ = name => configuredMonths(name);
    verifyPassword_ = password => password === 'admin-test';
    jsonResponse = value => value;
    syncAmoCrmLeads_ = payload => invoke('syncAmoCrmLeads', payload);
    syncMainPsSales_ = payload => invoke('syncPsSales', payload);
    syncWordstatDemand_ = payload => invoke('protectedWordstat', payload);
    wordstatSheetDemand_ = persist => invoke('sheetWordstat', { persist });
    wordstatSourceType_ = () => sourceType;
    syncDemandOutcomes_ = payload => invoke('syncDemandOutcomes', payload);
    syncLeadConversion_ = payload => invoke('syncLeadConversion', payload);
    syncAmoCrmMonth_ = payload => invoke('syncAmoCrmMonth', payload);
    upsertDailyValues_ = payload => invoke('upsertDailyValues', payload);
    createMonth_ = payload => invoke('createMonth', payload);
    updateForecastCoefficients_ = payload => invoke('updateForecastCoefficients', payload);
    ({ post: body => doPost({ postData: { contents: JSON.stringify(body) } }) });`, {
    Date: Clock,
    sourceType: options.sourceType || 'sheet',
    setup: () => { state.setup++; if (options.setupError) throw new Error('setup failed'); },
    configuredMonths: name => {
      assert.equal(name, 'Month_Config');
      state.monthReads++;
      return (options.months || ['2026-10', '2026-11']).map(monthKey => ({ monthKey }));
    },
    invoke: (action, payload) => {
      assert.equal(locked, false, 'The handler must be free to obtain its own ScriptLock');
      state.calls.push({ action, payload: clone(payload) });
      return options.handler ? options.handler(action, payload) : { status: 'success', action, unchanged: 42 };
    },
    Utilities: {
      getUuid: () => `lease-${++serial}`,
      formatDate: (value, zone) => new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(value),
      DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' },
      computeDigest: (algorithm, value) => [...createHash(algorithm).update(value).digest()],
    },
    PropertiesService: { getScriptProperties: () => ({
      getProperty: key => properties.get(key) ?? null,
      setProperty: (key, value) => { state.propertyWrites++; properties.set(key, value); },
      deleteProperty: key => { state.propertyWrites++; properties.delete(key); },
    }) },
    LockService: { getScriptLock: () => ({
      tryLock: () => {
        state.locks++;
        if (locked || options.lockAvailable === false) return false;
        locked = true;
        return true;
      },
      releaseLock: () => { assert.equal(locked, true); locked = false; state.releases++; },
    }) },
  });
  return { api, state, properties, advance: milliseconds => { now += milliseconds; } };
}

function refresh(f, action, payload = {}, extra = {}) {
  return clone(f.api.post({ action: 'refreshReportData', password: '', payload: { action, payload }, ...extra }));
}

test('visitors refresh the five fixed sources with the existing response shape and no admin password', () => {
  const f = fixture();
  const cases = [
    ['syncAmoCrmLeads', range(), 'syncAmoCrmLeads', range()],
    ['syncPsSales', range('2026-11-01'), 'syncPsSales', range('2026-11-01')],
    ['syncWordstatDemand', {}, 'sheetWordstat', { persist: true }],
    ['syncDemandOutcomes', {}, 'syncDemandOutcomes', { includeExamGroups: true }],
    ['syncLeadConversion', range('2026-11-01'), 'syncLeadConversion', range('2026-11-01')],
  ];
  for (const [action, payload, handler, expected] of cases) {
    const result = refresh(f, action, payload);
    assert.equal(result.ok, true, JSON.stringify(result));
    assert.deepEqual(result.data, { status: 'success', action: handler, unchanged: 42 });
    assert.deepEqual(f.state.calls.at(-1), { action: handler, payload: expected });
  }
});

test('the public route cannot dispatch admin mutations or accept caller-owned data and connection settings', () => {
  for (const action of ['syncAmoCrmMonth', 'upsertDailyValues', 'createMonth', 'updateForecastCoefficients',
    'setRoistatRecommendedFields', 'refreshRoistatFields', 'syncRoistatBrands', '__proto__', 'constructor']) {
    const f = fixture();
    assert.equal(refresh(f, action).ok, false, action);
    assert.equal(f.state.setup, 0); assert.equal(f.state.calls.length, 0); assert.equal(f.state.propertyWrites, 0);
  }
  for (const payload of [{ ...range(), records: [] }, { ...range(), password: 'admin-test' },
    { ...range(), sourceUrl: 'https://example.invalid' }, { ...range(), monthKey: '2026-11' },
    { ...range(), from: '2026-11-29' }, { ...range(), force: true }]) {
    const f = fixture();
    assert.equal(refresh(f, 'syncAmoCrmLeads', payload).ok, false);
    assert.equal(f.state.setup, 0); assert.equal(f.state.propertyWrites, 0);
  }
  for (const body of [
    { action: 'refreshReportData', payload: { action: 'syncWordstatDemand', payload: {}, records: [] } },
    { action: 'refreshReportData', payload: { action: 'syncWordstatDemand', payload: { sourceType: 'api' } } },
    { action: 'refreshReportData', payload: { action: 'syncDemandOutcomes', payload: { includeExamGroups: 'true' } } },
    { action: 'refreshReportData', payload: [] },
  ]) {
    const f = fixture();
    assert.equal(f.api.post(body).ok, false);
    assert.equal(f.state.setup, 0); assert.equal(f.state.propertyWrites, 0);
  }
});

test('all public date validation happens before setup, lease writes, and source imports', () => {
  for (const payload of [range('2026-02-30', '2026-03-01'), range('2026-11-31', '2026-11-31'),
    range('2026-11-30', '2026-11-29'), range('2026-11-28'), range('2026-12-01', '2026-12-01'),
    range('2026-09-01', '2026-09-02'), range('2026-11-29T00:00:00Z'), { toDate: '2026-11-30' }]) {
    const f = fixture();
    assert.equal(refresh(f, 'syncAmoCrmLeads', payload).ok, false, JSON.stringify(payload));
    assert.equal(f.state.setup, 0); assert.equal(f.state.calls.length, 0); assert.equal(f.state.propertyWrites, 0);
  }
  for (const action of ['syncPsSales', 'syncLeadConversion']) {
    const f = fixture();
    assert.equal(refresh(f, action, range('2026-10-31', '2026-11-01')).ok, false);
    assert.equal(f.state.setup, 0); assert.equal(f.state.calls.length, 0);
  }
});

test('Moscow midnight determines today and both configured months permit a two-day AMO boundary chunk', () => {
  const f = fixture({ now: '2026-11-29T21:00:00Z' });
  assert.equal(refresh(f, 'syncAmoCrmLeads', range()).ok, true);
  assert.equal(refresh(f, 'syncAmoCrmLeads', range('2026-10-31', '2026-11-01')).ok, true);
  const absentMonth = fixture({ months: ['2026-11'] });
  assert.equal(refresh(absentMonth, 'syncAmoCrmLeads', range('2026-10-31', '2026-11-01')).ok, false);
});

test('public Wordstat never calls the API and outcomes always include the fixed exam-groups source', () => {
  const f = fixture({ sourceType: 'api' });
  assert.equal(refresh(f, 'syncWordstatDemand').ok, false);
  assert.equal(f.state.calls.length, 0); assert.equal(f.state.setup, 0);
  const sheet = fixture();
  assert.equal(refresh(sheet, 'syncDemandOutcomes', { includeExamGroups: false }).ok, true);
  assert.deepEqual(sheet.state.calls[0].payload, { includeExamGroups: true });
});

test('protected mutations still require the admin password before any service mutation', () => {
  for (const action of ['upsertDailyValues', 'createMonth', 'updateForecastCoefficients', 'syncAmoCrmLeads', 'syncAmoCrmMonth']) {
    const f = fixture();
    const result = f.api.post({ action, password: 'wrong', payload: range() });
    assert.equal(result.ok, false); assert.match(result.error, /пароль/);
    assert.equal(f.state.setup, 0); assert.equal(f.state.calls.length, 0); assert.equal(f.state.propertyWrites, 0);
  }
  const f = fixture();
  assert.equal(f.api.post({ action: 'upsertDailyValues', password: 'admin-test', payload: { records: [] } }).ok, true);
});

test('public and protected imports share one lease without holding the ScriptLock during a handler', () => {
  let concurrent;
  let f;
  f = fixture({ handler: () => {
    concurrent = f.api.post({ action: 'syncPsSales', password: 'admin-test', payload: range() });
    return { status: 'success' };
  } });
  assert.equal(refresh(f, 'syncAmoCrmLeads', range()).ok, true);
  assert.equal(concurrent.ok, false); assert.match(concurrent.error, /уже|выполняется/);
  assert.equal(f.state.calls.length, 1);
});

test('a successful action is cooled down for 60 seconds while a different chunk or PS can follow immediately', () => {
  const f = fixture();
  assert.equal(refresh(f, 'syncAmoCrmLeads', range('2026-11-28', '2026-11-29')).ok, true);
  const duplicate = f.api.post({ action: 'syncAmoCrmLeads', password: 'admin-test',
    payload: { toDate: '2026-11-29', fromDate: '2026-11-28' } });
  assert.equal(duplicate.ok, false); assert.match(duplicate.error, /обновлен|обновлён|секунд/);
  assert.equal(refresh(f, 'syncAmoCrmLeads', range('2026-11-30', '2026-11-30')).ok, true);
  assert.equal(refresh(f, 'syncPsSales', range('2026-11-01')).ok, true);
  f.advance(60000);
  assert.equal(refresh(f, 'syncAmoCrmLeads', range('2026-11-28', '2026-11-29')).ok, true);
});

test('handler errors and explicit error results release the lease without creating a successful cooldown', () => {
  let attempts = 0;
  const f = fixture({ handler: () => {
    attempts++;
    if (attempts === 1) throw new Error('source failed');
    return attempts === 2 ? { status: 'error' } : { status: 'success' };
  } });
  assert.equal(refresh(f, 'syncAmoCrmLeads', range()).ok, false);
  assert.equal(refresh(f, 'syncAmoCrmLeads', range()).data.status, 'error');
  assert.equal(refresh(f, 'syncAmoCrmLeads', range()).ok, true);
  assert.equal(attempts, 3);
});

test('a crashed import lease blocks competitors until its finite timeout, then permits recovery', () => {
  const f = fixture();
  // Simulate the saved lease left by a terminated execution, without calling a handler.
  f.properties.set('REPORT_REFRESH_STATE', JSON.stringify({ lease: { id: 'abandoned', expiresAt: Date.parse('2026-11-30T06:08:00Z') }, completed: {} }));
  assert.equal(refresh(f, 'syncAmoCrmLeads', range()).ok, false);
  assert.equal(f.state.calls.length, 0);
  f.advance(480001);
  assert.equal(refresh(f, 'syncWordstatDemand').ok, true);
});

test('an expired old execution cannot clear a newer execution lease or its cooldown', () => {
  let f;
  f = fixture({ handler: action => {
    if (action === 'syncAmoCrmLeads') {
      f.advance(480001);
      assert.equal(refresh(f, 'syncPsSales', range()).ok, true);
    }
    return { status: 'success' };
  } });
  assert.equal(refresh(f, 'syncAmoCrmLeads', range()).ok, true);
  assert.equal(refresh(f, 'syncPsSales', range()).ok, false);
});

test('unavailable locks and malformed saved state fail closed without source or service mutations', () => {
  for (const options of [{ lockAvailable: false }, { properties: [['REPORT_REFRESH_STATE', '{bad-json']] }]) {
    const f = fixture(options);
    assert.equal(refresh(f, 'syncAmoCrmLeads', range()).ok, false);
    assert.equal(f.state.setup, 0); assert.equal(f.state.calls.length, 0); assert.equal(f.state.propertyWrites, 0);
  }
});
