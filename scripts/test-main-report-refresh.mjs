import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

const gs = readFileSync(new URL('../apps-script/AppsScript.gs', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
const periodsSource = readFileSync(new URL('../src/api/reportSyncPeriods.ts', import.meta.url), 'utf8');
const periodsJs = ts.transpileModule(periodsSource, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
const { buildReportSyncPeriods } = await import(`data:text/javascript;base64,${Buffer.from(periodsJs).toString('base64')}`);
const tree = ts.createSourceFile('App.tsx', app, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
function appFunction(name) {
  let declaration;
  function visit(node) {
    if (ts.isFunctionDeclaration(node) && node.name?.text === name) declaration = node.getText(tree);
    ts.forEachChild(node, visit);
  }
  visit(tree);
  return ts.transpileModule(declaration, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
}

test('amo import refreshes the shared daily facts before reporting success', async () => {
  const calls = [];
  const sync = runInNewContext(`${appFunction('syncAmoCrmLeads')}; syncAmoCrmLeads;`, {
    apiConfigured: true,
    buildReportSyncPeriods, formatDay: value => value.slice(5),
    setIsSavingDaily: value => calls.push(value ? 'loading' : 'idle'),
    setSavedMessage: message => { if (message.includes('done')) calls.push('success'); },
    refreshReportData: async () => { calls.push('api'); return { message: 'done' }; },
    refreshMainReportSnapshot: async () => { calls.push('fresh-daily-facts'); },
    getErrorMessage: error => error.message,
  });
  await sync('2026-10-01', '2026-10-21');
  assert.deepEqual(calls, ['loading', ...Array(11).fill('api'), 'fresh-daily-facts', 'success', 'idle']);
});

test('a failed amo import rereads saved facts and cannot appear successful to the refresh button', async () => {
  const calls = [];
  const sync = runInNewContext(`${appFunction('syncAmoCrmLeads')}; syncAmoCrmLeads;`, {
    apiConfigured: true, setIsSavingDaily: () => {}, setSavedMessage: () => {},
    buildReportSyncPeriods, formatDay: value => value.slice(5),
    refreshReportData: async () => { throw new Error('amo unavailable'); },
    refreshMainReportSnapshot: async () => calls.push('refresh'), getErrorMessage: error => error.message,
  });
  await assert.rejects(sync('2026-10-01', '2026-10-21'), /amo unavailable/);
  assert.deepEqual(calls, ['refresh']);
});

test('public report refresh completes each amo period before PS and rereads saved facts without admin credentials', async () => {
  const calls = [];
  let active = false;
  const sync = runInNewContext(`${appFunction('syncAmoCrmLeads')}; syncAmoCrmLeads;`, {
    apiConfigured: true, buildReportSyncPeriods, formatDay: value => value.slice(5),
    setIsSavingDaily: () => {}, setSavedMessage: () => {},
    refreshReportData: async (action, payload) => {
      assert.equal(active, false, 'an import must not overlap another import');
      active = true;
      calls.push([action, payload.fromDate, payload.toDate]);
      await Promise.resolve();
      active = false;
      return { status: 'success', message: 'done' };
    },
    refreshMainReportSnapshot: async () => calls.push('fresh-daily-facts'),
    getErrorMessage: error => error.message,
  });
  await sync('2026-11-26', '2026-11-30', '2026-11-01');
  assert.deepEqual(calls, [
    ['syncAmoCrmLeads', '2026-11-26', '2026-11-27'],
    ['syncAmoCrmLeads', '2026-11-28', '2026-11-29'],
    ['syncAmoCrmLeads', '2026-11-30', '2026-11-30'],
    ['syncPsSales', '2026-11-01', '2026-11-30'],
    'fresh-daily-facts',
  ]);
});

test('post-import refresh requires the shared service data and rejects an empty snapshot', async () => {
  const refresh = runInNewContext(`${appFunction('refreshMainReportSnapshot')}; refreshMainReportSnapshot;`, {
    seedMonthConfigs: [],
    loadPublicSheetSnapshot: async (_, options) => {
      assert.equal(options?.requireServiceSheets, true);
      return { records: [] };
    },
  });
  await assert.rejects(refresh(), /пуст/);
});

test('post-import reads cannot silently fall back to an older city sheet', async () => {
  const source = readFileSync(new URL('../src/api/publicSheetApi.ts', import.meta.url), 'utf8');
  const file = ts.createSourceFile('publicSheetApi.ts', source, ts.ScriptTarget.Latest, true);
  const declaration = file.statements.find(node => ts.isFunctionDeclaration(node) && node.name?.text === 'loadPublicSheetSnapshot');
  const js = ts.transpileModule(declaration.getText(file).replace('export ', ''), { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
  const read = runInNewContext(`${js}; loadPublicSheetSnapshot;`, {
    loadServiceSheetSnapshot: async () => { throw new Error('service unavailable'); },
    sourceSheets: [{ sheetName: 'legacy' }],
    loadGvizSheet: async () => { throw new Error('legacy should not be read'); },
  });
  await assert.rejects(read([], { requireServiceSheets: true }), /service unavailable/);
});

test('initial and background refresh preserve saved data during a service outage', async () => {
  let options;
  const writes = [];
  const refresh = runInNewContext(`${appFunction('loadFromPublicSheet')}; loadFromPublicSheet;`, {
    cancelled: false, seedMonthConfigs: [],
    loadPublicSheetSnapshot: async (_, value) => { options = value; throw new Error('temporary outage'); },
    setRecords: () => writes.push('records'), setMonthConfigs: () => writes.push('months'),
    setSavedMessage: message => writes.push(message), getErrorMessage: error => error.message,
  });
  await refresh();
  assert.equal(options?.requireServiceSheets, true);
  assert.equal(writes.length, 1);
  assert.match(writes[0], /temporary outage/);
});

function batchStore(initial, maxRows = initial.length) {
  const rows = initial.map(row => [...row]);
  const writes = [];
  const sheet = {
    getLastRow: () => rows.length,
    getLastColumn: () => rows[0].length,
    getMaxRows: () => maxRows,
    insertRowsAfter: (_, count) => { maxRows += count; },
    deleteRow: row => rows.splice(row - 1, 1),
    appendRow: values => { writes.push([values]); rows.push([...values]); },
    getRange(row, column, height, width) {
      return {
        getValues: () => rows.slice(row - 1, row - 1 + height).map(value => value.slice(column - 1, column - 1 + width)),
        setValues(values) {
          assert.ok(row + height - 1 <= maxRows);
          writes.push(values);
          values.forEach((value, index) => { rows[row - 1 + index] = [...value]; });
        },
      };
    },
  };
  const upsert = runInNewContext(`${gs}\nupsertRowsById_;`, {
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => sheet }) },
  });
  return { rows, writes, upsert: records => upsert('Test', ['id', 'fact'], records, record => [record.id, record.fact]) };
}

test('a full-month import batches existing and new rows and preserves untouched facts', () => {
  const store = batchStore([['id', 'fact'], ['manual', 90], ['a', 1], ['b', 2], ['c', 3]]);
  store.upsert([{ id: 'a', fact: 11 }, { id: 'b', fact: 22 }, { id: 'c', fact: 33 }, { id: 'new-1', fact: 44 }, { id: 'new-2', fact: 55 }]);
  assert.deepEqual(store.rows, [['id', 'fact'], ['manual', 90], ['a', 11], ['b', 22], ['c', 33], ['new-1', 44], ['new-2', 55]]);
  assert.equal(store.writes.length, 2);
});

test('separated updates preserve intervening rows and repeated ids use the final value', () => {
  const store = batchStore([['id', 'fact'], ['a', 1], ['manual', 90], ['b', 2]], 20);
  store.upsert([{ id: 'a', fact: 0 }, { id: 'b', fact: 22 }, { id: 'new', fact: 30 }, { id: 'new', fact: 31 }]);
  assert.deepEqual(store.rows, [['id', 'fact'], ['a', 0], ['manual', 90], ['b', 22], ['new', 31]]);
});

test('an incomplete amo page cannot overwrite the main report with partial counts', () => {
  const read = runInNewContext(`${gs}
    fetchAmoCrmEndpoint_ = (path, params) => {
      if (params.page === 1) return { _embedded: { leads: [{ id: 1 }] }, _links: { next: { href: 'next' } } };
      throw new Error('temporary HTTP 503');
    };
    fetchAmoCrmLeadsByDateField_;
  `, {
    Session: { getScriptTimeZone: () => 'Europe/Moscow' },
    Utilities: { parseDate: value => new Date(value.replace(' ', 'T') + '+03:00') },
  });
  assert.throws(() => read('2026-10-01', '2026-10-21', 'created_at', '1', 80, []), /503/);
});

test('a missing target pipeline cannot turn a month of saved facts into zero', () => {
  const read = runInNewContext(`${gs}\nsalesFetchAmoLeadsForDateRange_;`);
  assert.throws(() => read('2026-10-01', '2026-10-21', [], { pipelines: {} }), /воронки/);
});
