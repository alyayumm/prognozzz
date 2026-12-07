import assert from 'node:assert/strict';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertConfirmedUtfReconciliation, buildUtfImport, utfLedgerHeaders } from './build-utf-import.mjs';

const fileSha = 'a'.repeat(64);
const period = { from: '2026-12-01', to: '2026-12-06' };
const entry = (stableId, extra = {}) => ({
  stableId, rowIndex: 2, createdMinute: '2026-12-01 10:00', city: 'МСК',
  pipeline: 'МСК АШ', leads: 1, qualifiedOp: 1, qualifiedOm: 0, trafficSales: 0,
  flags: { messagePipeline: false }, oldAmoIds: [], ...extra,
});
const source = records => ({ sourceFileSha256: fileSha, period, records });
const reconciliation = (proofs = [], legacyRows = [], noteReferences = []) => ({
  exactUuidMatches: proofs, legacyRows, noteReferences,
});
const proof = (newId, oldAmoId, extra = {}) => ({
  confidence: 'high', newId, oldAmoId,
  evidence: ['legacy_title_contains_exact_new_crm_deal_uuid'], ...extra,
});
const old = (leadId, extra = {}) => ({
  leadId, createdMinuteMsk: '2026-12-02 09:00', city: 'МСК',
  leads: 1, qualifiedOp: 0, qualifiedOm: 0, trafficSales: 0, ...extra,
});
const daily = (result, date, city, metric) => result.records.find(r => r.date === date && r.city === city && r.metric === metric);

test('builds a complete absolute six-day/two-city snapshot with stable isolated IDs and PS blanks', () => {
  const input = source([entry('first', { trafficSales: 2, nameHash: 'private', phoneHashes: ['private'] })]);
  const result = buildUtfImport(input, reconciliation());
  assert.equal(result.records.length, 36);
  assert.equal(new Set(result.records.map(r => r.id)).size, 36);
  const lead = daily(result, '2026-12-01', 'МСК', 'Лиды');
  assert.equal(lead.id, 'utf-2026-12-01-МСК-Лиды');
  assert.equal(lead.channel, 'Новая CRM');
  assert.equal(lead.fact, 1);
  assert.ok(lead.comment.includes('[CRM_SOURCE=UTF]'));
  assert.ok(lead.comment.includes('[AMO_LEADS_ALL=1]'));
  assert.ok(lead.comment.includes(fileSha));
  const sale = daily(result, '2026-12-01', 'МСК', 'Продажи');
  assert.equal(sale.fact, 0);
  assert.equal(sale.trafficSales, 2);
  assert.equal(sale.paidSales, '');
  assert.equal(daily(result, '2026-12-06', 'СПБ', 'Квалы').fact, 0);
  assert.deepEqual(buildUtfImport(input, reconciliation()), result);
  assert.equal(JSON.stringify(result.ledger).includes('private'), false);
  assert.equal(result.ledger.sourceFileSha256, fileSha);
});

test('stores the full current replacement at the earlier old native date while auditing old counts separately', () => {
  const input = source([entry('migrated', { createdMinute: '2026-12-03 13:00', trafficSales: 1 })]);
  const result = buildUtfImport(input, reconciliation([proof('migrated', 'old-1')], [old('old-1')]));
  assert.equal(daily(result, '2026-12-01', 'МСК', 'Квалы').fact, 0);
  assert.equal(daily(result, '2026-12-02', 'МСК', 'Лиды').fact, 1);
  assert.equal(daily(result, '2026-12-02', 'МСК', 'Квалы').fact, 1);
  assert.equal(daily(result, '2026-12-02', 'МСК', 'Продажи').trafficSales, 1);
  assert.equal(result.ledger.records[0].resolution, 'merged');
  assert.equal(result.ledger.records[0].canonicalDate, '2026-12-02');
  assert.equal(result.ledger.records[0].oldAmoId, 'old-1');
  assert.equal(result.ledger.mergeAudit[0].oldMetrics.leads, 1);
  assert.deepEqual(Object.keys(result.ledger.records[0]), utfLedgerHeaders);
});

test('a later old-system copy never moves an earlier new-system arrival into the next day', () => {
  const input = source([entry('earlier-new', { createdMinute: '2026-12-01 13:41' })]);
  const result = buildUtfImport(input, reconciliation([proof('earlier-new', 'later-copy')], [
    old('later-copy', { createdMinuteMsk: '2026-12-02 13:45' }),
  ]));
  assert.equal(daily(result, '2026-12-01', 'МСК', 'Квалы').fact, 1);
  assert.equal(daily(result, '2026-12-02', 'МСК', 'Квалы').fact, 0);
  assert.equal(result.ledger.mergeAudit[0].oldFactDate, '2026-12-02');
  assert.equal(result.ledger.mergeAudit[0].oldCreatedMinuteMsk, '2026-12-02 13:45');
  assert.equal(result.ledger.mergeAudit[0].canonicalCreatedMinuteMsk, '2026-12-01 13:41');
});

test('a later legacy copy outside the file period is audited for cleanup while the original new arrival stays inside it', () => {
  const input = source([entry('arrived-on-sixth', { createdMinute: '2026-12-06 17:00' })]);
  const result = buildUtfImport(input, reconciliation([proof('arrived-on-sixth', 'copy-on-seventh')], [
    old('copy-on-seventh', { createdMinuteMsk: '2026-12-07 09:00' }),
  ]));
  assert.equal(result.records.length, 36);
  assert.equal(result.ledger.records[0].canonicalDate, '2026-12-06');
  assert.equal(result.ledger.mergeAudit[0].oldFactDate, '2026-12-07');
});

test('an exact city-pipeline proof keeps its earliest arrival even when the old contribution was zero', () => {
  const input = source([entry('reactivated', { createdMinute: '2026-12-03 12:00' })]);
  const result = buildUtfImport(input, reconciliation([proof('reactivated', 'old-chat')], [
    old('old-chat', { pipeline: 'МСК АШ', leads: 0 }),
  ]));
  assert.equal(result.ledger.records[0].resolution, 'merged');
  assert.equal(daily(result, '2026-12-02', 'МСК', 'Лиды').fact, 1);
});

test('explicit user confirmation accepts a proven same application but a probable or truthy flag is insufficient', () => {
  const input = source([entry('confirmed-by-user')]);
  const match = { newId: 'confirmed-by-user', oldAmoId: 'old-confirmed', confidence: 'high',
    userConfirmed: true, evidence: ['user_confirmed_same_application'], confirmedDate: '2026-12-07' };
  const confirmed = { ...reconciliation([], [old('old-confirmed')]), userConfirmedMatches: [match] };
  const result = buildUtfImport(input, confirmed);
  assert.equal(result.ledger.records[0].oldAmoId, 'old-confirmed');
  assert.equal(result.ledger.records[0].resolution, 'merged');
  assert.throws(() => buildUtfImport(input, { ...confirmed,
    userConfirmedMatches: [{ ...match, confidence: 'probable' }],
  }), /strict user confirmation/i);
  assert.throws(() => buildUtfImport(input, { ...confirmed,
    userConfirmedMatches: [{ ...match, userConfirmed: 'true' }],
  }), /strict user confirmation/i);
});

test('keeps unresolved note references as separate extras without automatically subtracting them', () => {
  const input = source([entry('unresolved', { oldAmoIds: ['prior'] })]);
  const refs = [{ newId: 'unresolved', oldAmoId: 'prior', confidence: 'probable' }];
  const result = buildUtfImport(input, reconciliation([], [old('prior')], refs));
  assert.equal(daily(result, '2026-12-01', 'МСК', 'Лиды').fact, 1);
  assert.equal(result.ledger.records[0].resolution, 'unresolved');
  assert.deepEqual(result.ledger.unresolvedReferences[0].oldAmoIds, ['prior']);
});

test('a UUID reference in an excluded legacy pipeline never removes a new city lead', () => {
  const input = source([entry('not-counted-before')]);
  const legacy = old('quality-control', { leads: 0, qualifiedOp: 0, qualifiedOm: 0, trafficSales: 0 });
  const result = buildUtfImport(input, reconciliation([proof('not-counted-before', 'quality-control')], [legacy]));
  assert.equal(daily(result, '2026-12-01', 'МСК', 'Лиды').fact, 1);
  assert.equal(result.ledger.records[0].resolution, 'unresolved');
});

test('excludes messaging and keeps distinct normalized keys for two masked IDs', () => {
  const input = source([
    entry('newcrm:anon:first', { rowIndex: 47 }), entry('newcrm:anon:second', { rowIndex: 92 }),
    entry('message', { pipeline: 'Сообщения МСК', flags: { messagePipeline: true }, trafficSales: 2 }),
  ]);
  const result = buildUtfImport(input, reconciliation());
  assert.equal(daily(result, '2026-12-01', 'МСК', 'Лиды').fact, 2);
  assert.equal(daily(result, '2026-12-01', 'МСК', 'Квалы').fact, 2);
  assert.equal(daily(result, '2026-12-01', 'МСК', 'Продажи').trafficSales, 0);
  assert.equal(result.ledger.records.length, 3);
  assert.equal(new Set(result.ledger.records.map(r => r.sourceStableId)).size, 3);
});

test('rejects duplicate source identities and a legacy deal matched to two new identities', () => {
  assert.throws(() => buildUtfImport(source([entry('same'), entry('same')]), reconciliation()), /duplicate sourceStableId/i);
  assert.throws(() => buildUtfImport(source([entry('one'), entry('two')]), reconciliation([
    proof('one', 'same-old'), proof('two', 'same-old'),
  ], [old('same-old')])), /one-to-one/i);
});

test('replaces an old ROP OM qualification with a current OP without a negative supplemental OM count', () => {
  const input = source([entry('now-op', { createdMinute: '2026-12-03 10:00' })]);
  const result = buildUtfImport(input, reconciliation([proof('now-op', 'old-rop')], [
    old('old-rop', { qualifiedOp: 0, qualifiedOm: 1 }),
  ]));
  const qualification = daily(result, '2026-12-02', 'МСК', 'Квалы');
  assert.equal(qualification.fact, 1);
  assert.equal(qualification.omQualified, 0);
  assert.equal(result.ledger.mergeAudit[0].oldMetrics.qualifiedOm, 1);
  assert.equal(result.ledger.records[0].oldAmoId, 'old-rop');
});

test('rejects out-of-scope original dates and invalid source counts, and supports another complete period', () => {
  assert.throws(() => buildUtfImport(source([entry('bad')]), reconciliation([
    proof('bad', 'november'),
  ], [old('november', { createdMinuteMsk: '2026-11-30 20:00' })])), /outside import period/i);
  assert.throws(() => buildUtfImport(source([entry('bad', { qualifiedOp: -1 })]), reconciliation()), /nonnegative integer/i);
  const january = { sourceFileSha256: fileSha, period: { from: '2027-01-01', to: '2027-01-02' }, records: [] };
  assert.equal(buildUtfImport(january, reconciliation()).records.length, 12);
});

test('confirmed output requires both canonical city coverage and completed sync-log coverage', () => {
  const dates = Array.from({ length: 6 }, (_, index) => `2026-12-0${index + 1}`);
  const confirmed = { snapshot: { completedPeriodNotConfirmed: false }, coverage: {
    confirmedCityDates: { МСК: dates, СПБ: dates },
    successfulSyncRanges: [{ fromDate: period.from, toDate: period.to, status: 'warning', amoComplete: true }],
  } };
  assert.doesNotThrow(() => assertConfirmedUtfReconciliation(confirmed, period));
  assert.throws(() => assertConfirmedUtfReconciliation({ snapshot: { completedPeriodNotConfirmed: true } }, period), /not confirmed/i);
  assert.throws(() => assertConfirmedUtfReconciliation({ ...confirmed, coverage: { ...confirmed.coverage,
    confirmedCityDates: { МСК: dates, СПБ: dates.slice(1) },
  } }, period), /canonical city dates/i);
  assert.throws(() => assertConfirmedUtfReconciliation({ ...confirmed, coverage: { ...confirmed.coverage,
    successfulSyncRanges: [{ fromDate: period.from, toDate: period.to, status: 'warning' }],
  } }, period), /sync-log coverage/i);
});

test('CLI preserves an existing output on unconfirmed reconciliation and permits an explicit local preview', () => {
  const directory = mkdtempSync(join(fileURLToPath(new URL('../', import.meta.url)), '.utf-import-test-'));
  const inputPath = join(directory, 'input.json'), reconPath = join(directory, 'recon.json'), outputPath = join(directory, 'output.json');
  const script = fileURLToPath(new URL('./build-utf-import.mjs', import.meta.url));
  try {
    writeFileSync(inputPath, JSON.stringify(source([])));
    writeFileSync(reconPath, JSON.stringify({ ...reconciliation(), snapshot: { completedPeriodNotConfirmed: true } }));
    writeFileSync(outputPath, 'last successful output');
    assert.throws(() => execFileSync(process.execPath, [script, inputPath, reconPath, outputPath], { stdio: 'pipe' }), /Command failed/);
    assert.equal(readFileSync(outputPath, 'utf8'), 'last successful output');
    execFileSync(process.execPath, [script, inputPath, reconPath, outputPath, '--preview'], { stdio: 'pipe' });
    const saved = JSON.parse(readFileSync(outputPath, 'utf8'));
    assert.equal(saved.ledger.preview, true);
    assert.equal(saved.ledger.reconciliation.status, 'partial');
    assert.equal(saved.records.length, 36);
  } finally {
    for (const path of [inputPath, reconPath, outputPath]) if (existsSync(path)) unlinkSync(path);
    rmdirSync(directory);
  }
});
