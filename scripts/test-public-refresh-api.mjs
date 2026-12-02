import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

const apiSource = readFileSync(new URL('../src/api/reportApi.ts', import.meta.url), 'utf8');
const compile = source => ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

function api() {
  const requests = [];
  const exports = {};
  const code = compile(apiSource.replaceAll('import.meta.env', 'testEnv'));
  runInNewContext(`(function(exports) {${code}\n})`, {
    testEnv: { VITE_ADMIN_PASSWORD: 'stale-env-password' },
    fetch: async (_, options) => {
      requests.push(JSON.parse(options.body));
      return { json: async () => ({ ok: true, data: { status: 'success' } }) };
    },
  })(exports);
  return { ...exports, requests };
}

test('all five public refreshes explicitly omit admin credentials even when an environment password is configured', async () => {
  const client = api();
  const actions = ['syncAmoCrmLeads', 'syncPsSales', 'syncWordstatDemand', 'syncDemandOutcomes', 'syncLeadConversion'];
  for (const action of actions) {
    const payload = { fromDate: '2026-11-29', toDate: '2026-11-30' };
    assert.equal((await client.refreshReportData(action, payload)).status, 'success');
    assert.deepEqual(client.requests.at(-1), {
      action: 'refreshReportData', password: '', payload: { action, payload },
    });
  }
});

test('the public client rejects edit and credential operations before sending a request', () => {
  const client = api();
  for (const action of ['upsertDailyValues', 'updateForecastCoefficients', 'upsertEvent', 'createMonth', 'verifyPassword', 'refreshRoistatFields', 'syncAmoCrmMonth', 'unknown']) {
    assert.throws(() => client.refreshReportData(action), /нельзя выполнить/);
  }
  assert.equal(client.requests.length, 0);
});

test('administrative calls retain their own explicit or configured password', async () => {
  const client = api();
  await client.callReportApi('upsertDailyValues', {}, 'editor-password');
  assert.equal(client.requests.at(-1).password, 'editor-password');
  await client.callReportApi('createMonth');
  assert.equal(client.requests.at(-1).password, 'stale-env-password');
});

test('demand and conversion refresh clients use the public path while normal reads keep their existing endpoints', async () => {
  for (const [file, loadName, loadArgs, refreshName, refreshArgs, readAction, refreshAction] of [
    ['wordstatApi.ts', 'loadWordstatDemand', [], 'refreshWordstatDemand', [], 'getWordstatDemand', 'syncWordstatDemand'],
    ['leadConversionApi.ts', 'loadLeadConversion', ['2026-11'], 'refreshLeadConversion', ['2026-11-01', '2026-11-30'], 'getLeadConversion', 'syncLeadConversion'],
  ]) {
    const calls = [];
    const exports = {};
    const code = compile(readFileSync(new URL('../src/api/' + file, import.meta.url), 'utf8'));
    runInNewContext(`(function(exports, require) {${code}\n})`, {})(exports, () => ({
      callReportApi: async (...args) => { calls.push(['read', ...args]); return {}; },
      refreshReportData: async (...args) => { calls.push(['refresh', ...args]); return {}; },
    }));
    await exports[loadName](...loadArgs);
    await exports[refreshName](...refreshArgs);
    assert.equal(calls[0][0], 'read');
    assert.equal(calls[0][1], readAction);
    assert.equal(calls[1][0], 'refresh');
    assert.equal(calls[1][1], refreshAction);
    assert.ok(calls[1].length <= 3, 'public refresh does not accept an admin password');
  }
});
