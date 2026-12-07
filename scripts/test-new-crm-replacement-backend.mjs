import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';

const main = readFileSync(new URL('../apps-script/AppsScript.gs', import.meta.url), 'utf8') + '\n' + readFileSync(new URL('../apps-script/AmoDailyRawDiff.gs', import.meta.url), 'utf8');
const traffic = readFileSync(new URL('../apps-script/AmoTrafficSales.gs', import.meta.url), 'utf8');
const ledger = readFileSync(new URL('../apps-script/NewCrmImport.gs', import.meta.url), 'utf8');
const ledgerHeaders = ['sourceStableId', 'sourceFileSha256', 'fromDate', 'toDate', 'canonicalDate', 'city', 'resolution', 'oldAmoId', 'leads', 'qualifiedOp', 'qualifiedOm', 'trafficSales', 'reconciliationStatus', 'sourceRowIndex'];
const plain = value => JSON.parse(JSON.stringify(value));
const date = '2026-12-02';
const ledgerRow = (id, extra = {}) => ({
  sourceStableId: `new-${id}`, sourceFileSha256: 'a'.repeat(64), fromDate: '2026-12-01', toDate: '2026-12-06',
  canonicalDate: date, city: 'МСК', resolution: 'merged', oldAmoId: String(id),
  leads: 1, qualifiedOp: 1, qualifiedOm: 0, trafficSales: 0, reconciliationStatus: 'confirmed', sourceRowIndex: 2, ...extra,
});
function ledgerSheet(rows, headers = ledgerHeaders, read = () => {}) {
  const cells = [headers, ...rows.map(row => headers.map(key => row[key] ?? ''))];
  return { getLastRow: () => cells.length, getLastColumn: () => headers.length,
    getRange: () => ({ getDisplayValues: () => { read(); return cells.map(row => row.map(String)); } }) };
}
const cached = (id, extra = {}) => ({
  leadId: String(id), createdAt: `${date} 08:00:00`, createdDate: date,
  pipelineId: '4535038', pipelineName: 'МСК АШ', city: 'МСК',
  statusId: '41892613', stageName: 'Брифинг', responsibleUserId: '1',
  responsibleUserName: 'Менеджер', category: 'B', ...extra,
});
const daily = (metric, extra = {}) => ({
  id: `${date}-МСК-${metric}`, date, month: '2026-12', city: 'МСК', channel: 'Город',
  metric, fact: 3, plan: 10, forecast: 12, recommendations: 0, comment: 'сохранено', ...extra,
});
function fixture(cache, existing = [], replaced = ['1', '2']) {
  let saved = plain(existing);
  let ledgerReads = 0;
  const sheet = replaced.length ? ledgerSheet(replaced.map(id => ledgerRow(id)), undefined, () => { ledgerReads++; }) : null;
  const api = runInNewContext(`${main}\n${traffic}\n${ledger}
    getWeeklyReportSpreadsheet_ = () => ({getSheetByName: () => ledgerSheet});
    readObjects_ = () => readSaved();
    readAmoCrmRawLeadObjectsFast_ = () => cache;
    upsertRowsById_ = (sheet, headers, rows) => save(rows);
    rebuildWeeklySummary_ = () => {};
    ensureAmoCrmRawLeadSheet_ = () => {};
    readMainPsSalesSnapshot_ = () => ({ source: 'PS' });
    salesFetchAmoDictionaries_ = () => ({});
    salesFetchAmoLeadsForDateRange_ = () => [];
    syncMainPsSales_ = () => ({updated:0,months:[],warnings:[]});
    logAmoCrmSync_ = () => {};
    ({ facts: syncAmoCrmMainReportFacts_, snapshot: readMainAmoTrafficSalesSnapshot_, write: syncMainAmoTrafficSales_, sync: syncAmoCrmLeads_ });`, {
    cache, ledgerSheet: sheet, readSaved: () => saved,
    save: rows => {
      const byId = new Map(saved.map(row => [row.id, row]));
      for (const row of plain(rows)) byId.set(row.id, row);
      saved = [...byId.values()];
      return { updated: rows.length };
    },
    Session: { getScriptTimeZone: () => 'Europe/Moscow' },
    Utilities: { formatDate: value => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Moscow' }).format(value) },
  });
  return { api, saved: () => saved, ledgerReads: () => ledgerReads };
}

test('replacement removes old OM and old traffic once while full new counts, PS, manual and October remain intact', () => {
  const cache = [
    cached(1, { statusId: '143', stageName: 'Закрыто и не реализовано', lossReasonId: '23760226', lossReasonName: 'Дубль ЦЕЛЕВОЙ' }),
    cached(2, { statusId: '142', stageName: 'Успешно реализовано', category: 'A+B', closedAt: `${date} 10:00:00` }),
    cached(3),
  ];
  const utf = ['Лиды', 'Квалы', 'Продажи'].map(metric => daily(metric, {
    id: `utf-${date}-МСК-${metric}`, channel: 'Новая CRM', plan: 0, forecast: 0,
    fact: metric === 'Продажи' ? 0 : 2, omQualified: 0,
    trafficSales: metric === 'Продажи' ? 2 : '', paidSales: '', comment: '[CRM_SOURCE=UTF]',
  }));
  const manual = daily('Квалы', { id: 'manual-keep', date: '2026-11-15', channel: 'Ручная корректировка', fact: 1 });
  const october = daily('Квалы', { id: 'october-keep', date: '2026-10-01', month: '2026-10', fact: 55 });
  const sale = daily('Продажи', { fact: 77, paidSales: 77, trafficSales: 2 });
  const f = fixture(cache, [daily('Лиды'), daily('Квалы', { fact: 2, omQualified: 1 }), sale, ...utf, manual, october]);
  const rawBefore = plain(cache);
  const facts = f.api.facts(cache, date, date, []);
  const snapshot = f.api.snapshot(date, date);
  assert.deepEqual(plain(snapshot.cohortRecords.map(row => row.leadId)), ['3']);
  f.api.write(snapshot);
  const canonical = metric => f.saved().find(row => row.id === `${date}-МСК-${metric}`);
  assert.equal(canonical('Лиды').fact, 1);
  assert.equal(canonical('Квалы').fact, 1);
  assert.equal(canonical('Квалы').omQualified, 0);
  assert.equal(canonical('Продажи').trafficSales, 0);
  assert.equal(canonical('Продажи').paidSales, 77);
  assert.equal(canonical('Продажи').fact, 77);
  assert.equal(facts.amoSalesAudit.count, 2, 'closed-date audit remains a separate unfiltered old-CRM cross-check');
  for (const original of [...utf, manual, october]) assert.deepEqual(f.saved().find(row => row.id === original.id), original);
  const first = f.saved();
  f.api.facts(cache, date, date, []);
  f.api.write(f.api.snapshot(date, date));
  assert.deepEqual(f.saved(), first);
  assert.deepEqual(cache, rawBefore);
});

test('historical recomputation excludes replacements and UTF rows cannot certify old AMO coverage', () => {
  const utf = daily('Продажи', { id: 'utf-old', date: '2026-10-01', channel: 'Новая CRM', trafficSales: 4, comment: '[CRM_SOURCE=UTF]' });
  const empty = fixture([cached(1)], [utf]);
  const snapshot = empty.api.snapshot('2026-12-03', '2026-12-03');
  assert.ok(snapshot.rows.every(row => row.date === '2026-12-03'));
  assert.deepEqual(plain(snapshot.historicalMonths), []);
  const history = fixture([cached(1)], [daily('Продажи', { trafficSales: 0 }), daily('Лиды'), daily('Квалы', { omQualified: 1 })]);
  const historical = history.api.snapshot('2026-12-03', '2026-12-03');
  const oldRows = historical.rows.filter(row => row.date === date);
  assert.equal(oldRows.find(row => row.metric === 'Лиды').fact, 0);
  assert.equal(oldRows.find(row => row.metric === 'Квалы').fact, 0);
  assert.equal(oldRows.find(row => row.metric === 'Квалы').omQualified, 0);
});

test('one AMO refresh uses one validated replacement snapshot for traffic and qualification', () => {
  const f = fixture([cached(1), cached(3)]);
  f.api.sync({fromDate: date, toDate: date});
  assert.equal(f.ledgerReads(), 1);
  assert.equal(f.saved().find(row => row.city === 'МСК' && row.metric === 'Квалы').fact, 1);
});

function readLedger(sheet) {
  return runInNewContext(`${ledger}\nreadNewCrmReplacedAmoIds_();`, {
    getWeeklyReportSpreadsheet_: () => ({getSheetByName: name => {
      assert.equal(name, 'CRM_UTF_Import'); return sheet;
    }}),
  });
}

test('only confirmed merged ledger rows exclude old IDs; absent ledger supports the unchanged report', () => {
  assert.equal(readLedger(null).size, 0);
  const ids = readLedger(ledgerSheet([ledgerRow(123), ledgerRow(456, {resolution:'extra', oldAmoId:''})]));
  assert.deepEqual([...ids], ['123']);
});

test('present unconfirmed or malformed replacement ledgers fail instead of silently restoring old facts', () => {
  for (const extra of [
    {reconciliationStatus:'partial'}, {reconciliationStatus:'unknown'}, {sourceFileSha256:'bad'},
    {fromDate:'2026-12-07'}, {toDate:'2026-12-01'}, {canonicalDate:'2026-11-30'}, {canonicalDate:'2026-02-31'},
    {city:'Москва'}, {oldAmoId:'not-numeric'}, {oldAmoId:'0'}, {oldAmoId:'9007199254740993'},
    {sourceStableId:''}, {sourceRowIndex:''}, {sourceRowIndex:'bad'}, {leads:''}, {qualifiedOp:-1},
    {trafficSales:3}, {qualifiedOp:1,qualifiedOm:1}, {resolution:'unknown'}, {resolution:'extra',oldAmoId:'123'},
  ]) assert.throws(() => readLedger(ledgerSheet([ledgerRow(123,extra)])), /журнал замещений/);
  assert.throws(() => readLedger(ledgerSheet([])), /журнал замещений/);
  assert.throws(() => readLedger(ledgerSheet([ledgerRow(1)],ledgerHeaders.slice(1))), /журнал замещений/);
  assert.throws(() => readLedger(ledgerSheet([ledgerRow(1),ledgerRow(2,{sourceStableId:'new-1'})])), /журнал замещений/);
  assert.throws(() => readLedger(ledgerSheet([ledgerRow(1),ledgerRow(1,{sourceStableId:'another'})])), /журнал замещений/);
  assert.throws(() => readLedger({getLastRow:()=>{throw new Error('Ledger transport failure');}}), /transport failure/);
});
