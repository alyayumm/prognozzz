import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const cities = ['МСК', 'СПБ'];
const measures = ['leads', 'qualifiedOp', 'qualifiedOm', 'trafficSales'];
const metrics = ['Лиды', 'Квалы', 'Продажи'];
const proofEvidence = 'legacy_title_contains_exact_new_crm_deal_uuid';
const emptyCounts = () => Object.fromEntries(measures.map(key => [key, 0]));
export const utfLedgerHeaders = [
  'sourceStableId', 'sourceFileSha256', 'fromDate', 'toDate', 'canonicalDate', 'city', 'resolution',
  'oldAmoId', 'leads', 'qualifiedOp', 'qualifiedOm', 'trafficSales', 'reconciliationStatus', 'sourceRowIndex',
];

function isoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value))) throw new Error('Expected ISO calendar date');
  const parsed = new Date(`${value}T00:00:00Z`);
  if (!Number.isFinite(+parsed) || parsed.toISOString().slice(0, 10) !== value) throw new Error('Invalid calendar date');
  return value;
}

function eachDate(from, to) {
  isoDate(from); isoDate(to);
  if (from > to) throw new Error('Import period is reversed');
  const result = [];
  for (let day = new Date(`${from}T00:00:00Z`); day.toISOString().slice(0, 10) <= to; day.setUTCDate(day.getUTCDate() + 1)) {
    result.push(day.toISOString().slice(0, 10));
  }
  return result;
}

function nativeMinute(value) {
  const minute = String(value || '').replace('T', ' ').slice(0, 16);
  isoDate(minute.slice(0, 10));
  if (!/^\d{4}-\d{2}-\d{2} (?:[01]\d|2[0-3]):[0-5]\d$/.test(minute)) throw new Error('Expected native creation minute in Moscow time');
  return minute;
}

function readCounts(record, context) {
  const counts = {};
  for (const key of measures) {
    const value = record[key];
    if (!Number.isSafeInteger(value) || value < 0 || value > (key === 'trafficSales' ? 2 : 1)) {
      throw new Error(`${context}: ${key} must be a nonnegative integer within the per-deal limit`);
    }
    counts[key] = value;
  }
  if (counts.qualifiedOp && counts.qualifiedOm) throw new Error(`${context}: OP and OM qualification overlap`);
  return counts;
}

function weekOfMonth(date) {
  const parsed = new Date(`${date}T00:00:00Z`);
  const first = new Date(Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), 1));
  return Math.floor((parsed.getUTCDate() + (first.getUTCDay() + 6) % 7 - 1) / 7) + 1;
}

export function assertConfirmedUtfReconciliation(reconciliation, period) {
  if (reconciliation.snapshot?.completedPeriodNotConfirmed !== false) throw new Error('Reconciliation is not confirmed; use --preview only for a local draft');
  const dates = eachDate(period.from, period.to), coverage = reconciliation.coverage || {};
  for (const city of cities) {
    const confirmed = new Set(coverage.confirmedCityDates?.[city] || []);
    if (dates.some(date => !confirmed.has(date))) throw new Error(`Missing confirmed canonical city dates: ${city}`);
  }
  const synced = new Set();
  for (const range of coverage.successfulSyncRanges || []) {
    if (!['success', 'warning'].includes(range.status) || range.amoComplete !== true) continue;
    for (const date of eachDate(range.fromDate, range.toDate)) synced.add(date);
  }
  if (dates.some(date => !synced.has(date))) throw new Error('Missing completed amoCRM sync-log coverage');
}

/** Prepare absolute supplemental rows only. This function never contacts or modifies a service. */
export function buildUtfImport(normalized, reconciliation, options = {}) {
  const fileSha = normalized.sourceFileSha256;
  if (!/^[a-f0-9]{64}$/i.test(fileSha || '')) throw new Error('Missing source file SHA256');
  if (!Array.isArray(normalized.records)) throw new Error('Missing normalized records');
  const from = options.fromDate || normalized.period?.from;
  const to = options.toDate || normalized.period?.to;
  const dates = eachDate(from, to);
  const allowedDates = new Set(dates);
  const sourceById = new Map();
  for (const record of normalized.records) {
    const id = String(record.stableId || '').trim();
    if (!id || id.includes('[скрыто]')) throw new Error('Missing normalized sourceStableId');
    if (sourceById.has(id)) throw new Error('Duplicate sourceStableId');
    if (!cities.includes(record.city)) throw new Error('Unsupported source city');
    nativeMinute(record.createdMinute);
    sourceById.set(id, record);
  }

  const legacyById = new Map();
  for (const record of reconciliation.legacyRows || []) {
    const id = String(record.leadId || '');
    if (!id || legacyById.has(id)) throw new Error('Duplicate or missing legacy leadId');
    legacyById.set(id, record);
  }
  const proofs = new Map(), matchedOld = new Set();
  for (const match of [...(reconciliation.exactUuidMatches || []), ...(reconciliation.userConfirmedMatches || [])]) {
    const reverseLink = match.evidence?.includes(proofEvidence);
    const userConfirmed = match.userConfirmed === true && match.evidence?.includes('user_confirmed_same_application');
    if (match.confidence !== 'high' || (!reverseLink && !userConfirmed)) {
      throw new Error('A migration proof requires an exact reverse UUID link or strict user confirmation');
    }
    const newId = String(match.newId || ''), oldId = String(match.oldAmoId || '');
    if (proofs.has(newId) || matchedOld.has(oldId)) throw new Error('Migration mappings must be one-to-one');
    if (!sourceById.has(newId) || !legacyById.has(oldId)) throw new Error('Migration proof references a missing snapshot identity');
    proofs.set(newId, oldId); matchedOld.add(oldId);
  }

  const daily = new Map(dates.flatMap(date => cities.map(city => [`${date}|${city}`, emptyCounts()])));
  const ledgerRecords = [], mergeAudit = [], unresolvedReferences = [];
  const reconciliationStatus = reconciliation.snapshot?.completedPeriodNotConfirmed === true ? 'partial'
    : reconciliation.snapshot?.completedPeriodNotConfirmed === false ? 'confirmed' : 'unknown';
  for (const [sourceStableId, record] of [...sourceById].sort(([a], [b]) => a.localeCompare(b))) {
    const originalCounts = readCounts(record, 'Source deal');
    const message = Boolean(record.flags?.messagePipeline) || /сообщ/i.test(record.pipeline || '');
    const currentCounts = message ? emptyCounts() : originalCounts;
    const oldAmoId = proofs.get(sourceStableId);
    const legacy = oldAmoId ? legacyById.get(oldAmoId) : undefined;
    const oldCounts = legacy ? readCounts(legacy, 'Legacy deal') : emptyCounts();
    // A copy in ORK/quality-control outside counted city facts cannot erase a new city lead.
    const legacyCityPipeline = ['мск аш', 'спб аш'].includes(String(legacy?.pipeline || '').trim().toLowerCase());
    const merged = Boolean(legacy && (legacyCityPipeline || measures.some(key => oldCounts[key] > 0)));
    if (merged && legacy.city !== record.city) throw new Error('Proven migration has conflicting cities');
    const newMinute = nativeMinute(record.createdMinute);
    const oldMinute = merged ? nativeMinute(legacy.createdMinuteMsk) : '';
    const canonicalMinute = merged && oldMinute < newMinute ? oldMinute : newMinute;
    const date = canonicalMinute.slice(0, 10);
    if (!allowedDates.has(date)) throw new Error('Canonical creation date is outside import period');
    const unresolvedOldAmoIds = [...new Set([
      ...(record.oldAmoIds || []),
      ...(reconciliation.noteReferences || []).filter(r => r.newId === sourceStableId).map(r => r.oldAmoId),
      ...(!merged && oldAmoId ? [oldAmoId] : []),
    ].map(String))].filter(id => id && !(merged && id === oldAmoId)).sort();
    const target = daily.get(`${date}|${record.city}`);
    // The backend removes merged old IDs from canonical amoCRM facts; UTF stores the full replacement.
    for (const key of measures) target[key] += currentCounts[key];
    ledgerRecords.push({
      sourceStableId, sourceFileSha256: fileSha, fromDate: from, toDate: to,
      canonicalDate: date, city: record.city,
      resolution: merged ? 'merged' : unresolvedOldAmoIds.length ? 'unresolved' : message ? 'excluded_message' : 'extra',
      oldAmoId: merged ? oldAmoId : '', ...currentCounts, reconciliationStatus, sourceRowIndex: record.rowIndex,
    });
    if (merged) mergeAudit.push({
      sourceStableId, oldAmoId, oldMetrics: oldCounts, oldCreatedMinuteMsk: oldMinute,
      oldFactDate: oldMinute.slice(0, 10), newExportCreatedMinute: newMinute, canonicalCreatedMinuteMsk: canonicalMinute,
    });
    if (unresolvedOldAmoIds.length) unresolvedReferences.push({ sourceStableId, oldAmoIds: unresolvedOldAmoIds });
  }

  const records = [];
  for (const [key, values] of daily) {
    const [date, city] = key.split('|');
    for (const measure of measures) {
      if (!Number.isSafeInteger(values[measure]) || values[measure] < 0) {
        throw new Error(`Negative daily ${measure}: ${date} ${city}; resolve migration conflict before import`);
      }
    }
    for (const metric of metrics) {
      records.push({
        id: `utf-${date}-${city}-${metric}`, date, month: date.slice(0, 7), week: weekOfMonth(date),
        city, channel: 'Новая CRM', metric, plan: 0, forecast: 0,
        fact: metric === 'Лиды' ? values.leads : metric === 'Квалы' ? values.qualifiedOp : 0,
        omQualified: metric === 'Квалы' ? values.qualifiedOm : 0,
        recommendations: 0, omLeads: 0,
        trafficSales: metric === 'Продажи' ? values.trafficSales : '', paidSales: '',
        comment: `[CRM_SOURCE=UTF] [CRM_FILE_SHA256=${fileSha}]${metric === 'Лиды' ? ' [AMO_LEADS_ALL=1]' : ''}`,
      });
    }
  }
  if (records.length !== dates.length * cities.length * metrics.length || new Set(records.map(r => r.id)).size !== records.length) {
    throw new Error('Incomplete or duplicate absolute output rows');
  }
  const totals = emptyCounts();
  for (const values of daily.values()) for (const key of measures) totals[key] += values[key];
  return {
    ledger: {
      schemaVersion: 1, sourceSystem: 'UTF', sourceFileSha256: fileSha, period: { from, to },
      reconciliation: {
        status: reconciliation.snapshot?.completedPeriodNotConfirmed === true ? 'partial'
          : reconciliation.snapshot?.completedPeriodNotConfirmed === false ? 'confirmed' : 'unknown',
        legacySnapshotModifiedTime: reconciliation.snapshot?.finalModifiedTime || '',
        coveredDays: Object.keys(reconciliation.coverage?.legacyDecemberByMskDate || {}).sort(),
      },
      sheet: 'CRM_UTF_Import', headers: utfLedgerHeaders,
      records: ledgerRecords, mergeAudit, unresolvedReferences,
    },
    records,
    summary: {
      sourceRecords: ledgerRecords.length, outputRows: records.length,
      mergedRecords: ledgerRecords.filter(r => r.resolution === 'merged').length,
      unresolvedRecords: unresolvedReferences.length,
      supplementalTotals: totals,
    },
  };
}

async function main() {
  const args = process.argv.slice(2), [normalizedPath, reconciliationPath, outputPath, mode] = args;
  if (!normalizedPath || !reconciliationPath || !outputPath || (args.length !== 3 && !(args.length === 4 && mode === '--preview'))) {
    throw new Error('Usage: node scripts/build-utf-import.mjs normalized.json reconciliation.json output.json [--preview]');
  }
  if ([normalizedPath, reconciliationPath].some(path => resolve(path) === resolve(outputPath))) throw new Error('Output must differ from source inputs');
  const [normalized, reconciliation] = await Promise.all([normalizedPath, reconciliationPath].map(async path => JSON.parse(await readFile(path, 'utf8'))));
  const output = buildUtfImport(normalized, reconciliation);
  if (mode !== '--preview') assertConfirmedUtfReconciliation(reconciliation, output.ledger.period);
  output.ledger.preview = mode === '--preview';
  await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`, 'utf8');
  console.log(JSON.stringify({ outputPath: resolve(outputPath), ...output.summary }));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
