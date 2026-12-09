import type { LeadConversionRecord } from "../api/leadConversionApi";

export type LeadConversionScope = "Все" | "МСК" | "СПБ";
export const LEAD_CONVERSION_VISIBLE_SOURCES = ["Яндекс Карты", "2ГИС", "Гугл Карты", "Сайт", "Директ"] as const;
export type LeadConversionSortKey = "label" | "visits" | "leads" | "conversionRate";
export type LeadConversionSortDirection = "asc" | "desc";
export type LeadConversionOption = { value: string; label: string };
export type LeadConversionTotals = { visits: number; leads: number; conversionRate: number | null; recordCount: number };
export type LeadConversionGroup = LeadConversionTotals & {
  key: string;
  label: string;
  brand: string;
  source: string;
  sourceLabels: string[];
  domains: string[];
  brandCount: number;
  sourceCount: number;
};
export type LeadConversionFilters = { monthKey: string; scope: LeadConversionScope; brand: string; source: string; visibleSources?: readonly string[] };
/** History needs no domains, provider IDs or UTM payload; its count grain is date/city/brand/source. */
export type LeadConversionHistoryRecord = Pick<LeadConversionRecord, "date" | "city" | "brand" | "source" | "rawSource" | "visits" | "leads">;
export type LeadConversionMonthCoverage = { monthKey: string; ranges: Array<{ fromDate: string; toDate: string }>; updatedAt: string };
export type LeadConversionAnnualMonthRow = {
  monthKey: string;
  visits: number | null;
  leads: number | null;
  conversionRate: number | null;
  recordCount: number | null;
  coveredDays: number;
  expectedDays: number;
  isComplete: boolean;
  dates: string[];
};
export type LeadConversionAnnualRow = Omit<LeadConversionAnnualMonthRow, "monthKey" | "isComplete"> & {
  year: number;
  completedMonths: number;
  fromDate: string | null;
  toDate: string | null;
  coverageUnknown: boolean;
  months: LeadConversionAnnualMonthRow[];
};
export type LeadConversionDiagnosticStatus = "decline" | "stable" | "improved" | "insufficient" | "no-baseline" | "anomaly";
export type LeadConversionDiagnosticRow = {
  key: string;
  city: "МСК" | "СПБ";
  brand: string;
  source: string;
  currentVisits: number;
  currentLeads: number;
  currentRate: number | null;
  baselineVisits: number;
  baselineLeads: number;
  baselineRate: number | null;
  baselineBrandCount: number;
  deltaPp: number | null;
  hypotheticalLeadGap: number | null;
  status: LeadConversionDiagnosticStatus;
};
export type LeadConversionMonthlyDimension = "source" | "brand";
export type LeadConversionMonthlyMetric = "conversionRate" | "visits" | "leads";
export type LeadConversionMonthlyOptions = { year: number; dimension: LeadConversionMonthlyDimension; metric: LeadConversionMonthlyMetric };
export type LeadConversionMonthlyComparison = {
  previousMonthKey: string;
  currentValue: number | null;
  previousValue: number | null;
  delta: number | null;
  relativeChange: number | null;
  dayCount: number;
  currentDates: string[];
  previousDates: string[];
  currentVisits: number;
  currentLeads: number;
  previousVisits: number;
  previousLeads: number;
};
export type LeadConversionMonthlyCell = {
  monthKey: string;
  visits: number | null;
  leads: number | null;
  conversionRate: number | null;
  value: number | null;
  comparison: LeadConversionMonthlyComparison | null;
};
export type LeadConversionMonthlyRow = { key: string; label: string; cells: LeadConversionMonthlyCell[] };
type PreparedRecord = LeadConversionRecord & { brand: string; source: string; sourceLabels: string[] };

const unknownBrand = "Бренд не определён";
const unknownSource = "Источник не определён";
const otherSources = "Прочие / Нераспознанное";
const compareLabel = (a: string, b: string) => a.localeCompare(b, "ru");
const dimensionKey = (value: string) => JSON.stringify(value);

function classifySource(value: string): string | null {
  const text = value.replace(/\u00a0/g, " ").trim().toLocaleLowerCase("ru-RU").replace(/^(?::?utm:|:)/, "").replace(/:u:/g, "_");
  if (/^прямые\s+визиты$|^direct\s+(?:visits|traffic)(?:\s*\/\s*traffic)?$/.test(text)) return "Прямые визиты";
  if (/^geoadv_direct$|^direct\d+$|^yandex[\s._-]*direct(?:$|[\s/_-])|^яндекс[\s._-]*директ(?:$|[\s/_-])|^директ$/.test(text)) return "Директ";
  if (text === "2dqc" || /^(?:2gis|2гис)|(?:^|[\s_./-])(?:2gis|2гис)(?:$|[\s_./-])/.test(text)) return "2ГИС";
  if (/^(?:ya|yk)$|(?:^|[_\s/.-])(?:ykart|ykar)|^geoadv_.*(?:maps|organization_list)|^(?:яндекс\s*карты|yandex\s*maps)$/.test(text)) return "Яндекс Карты";
  if (/^go$|(?:^|[_\s/.-])(?:gkart|gmaps)|^(?:google\s*maps|гугл\s*карты)$/.test(text)) return "Гугл Карты";
  if (/^(?:yell\.ru|spravker|autoschool-firmika\.ru|jsprav(?:\.ru)?)$/.test(text)) return "Справочники";
  if (/^(?:perplexity|chatgpt\.com)$/.test(text)) return "Нейросети";
  if (text === "ig") return "Инстаграм";
  if (/(?:^|[\s/_-])organic(?:$|[\s/_-])|^seo(?:$|[\s/_.-])|^(?:site|сайт|yandex)$|^визиты\s+с\s+сайтов$|^ref(?:erals|errals|erral)$/.test(text)) return "Сайт";
  if (/^(?:tg|wa)$|telegram|whatsapp|viber|messengers|мессенджер/.test(text)) return "Мессенджеры";
  if (/^vk$|_vk$|^vk\.com(?:\/|$)|^вконтакте$|^vkontakte$/.test(text)) return "ВКонтакте";
  if (/cashback|к[еэ]шб[еэ]к/.test(text)) return "Рек/кешбэк";
  return null;
}

/** Prefer the audited provider code when a display name hides it behind a brand. */
export function groupLeadConversionSource(source: unknown, rawSource?: unknown): string {
  return classifySource(String(rawSource ?? "")) ?? classifySource(String(source ?? "")) ?? otherSources;
}

function brandWithCity(value: unknown, city: LeadConversionRecord["city"]): string {
  const label = String(value ?? "").trim() || unknownBrand;
  if (label === unknownBrand) return label;
  const brand = label
    .replace(/^(?:мск|спб)(?=$|[\s_.·,|/()[\]–—-])[\s_.·,|/()[\]–—-]*/i, "")
    .replace(/[\s_.·,|/()[\]–—-]+(?:мск|спб)[\s_.·,|/()[\]–—-]*$/i, "")
    .trim();
  return brand ? `${brand} · ${city === "МСК" || city === "СПБ" ? city : "город не определён"}` : unknownBrand;
}

function validDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const timestamp = Date.parse(`${date}T00:00:00Z`);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === date;
}

/** Group audited channels while preserving the provider labels and every observation. */
function prepare(record: LeadConversionHistoryRecord & Partial<LeadConversionRecord>, dimensions?: Map<string, { brand: string; source: string }>): PreparedRecord | null {
  if (!validDate(record.date) || !Number.isFinite(record.visits) || !Number.isFinite(record.leads) || record.visits < 0 || record.leads < 0) return null;
  const sourceLabel = String(record.source ?? "").trim() || unknownSource;
  const rawSource = String(record.rawSource ?? "").trim();
  const dimensionId = JSON.stringify([record.brand, record.city, sourceLabel, rawSource]);
  let labels = dimensions?.get(dimensionId);
  if (!labels) {
    labels = { brand: brandWithCity(record.brand, record.city), source: groupLeadConversionSource(sourceLabel, rawSource) };
    dimensions?.set(dimensionId, labels);
  }
  return { ...record, id: record.id ?? "", ...labels, rawSource, sourceLabels: [...new Set([sourceLabel, rawSource].filter(Boolean))], domain: String(record.domain ?? "").trim() };
}

export function conversionRate(leads: number, visits: number): number | null {
  return visits > 0 ? leads / visits * 100 : null;
}

function totals(records: PreparedRecord[]): LeadConversionTotals {
  const visits = records.reduce((sum, row) => sum + row.visits, 0);
  const leads = records.reduce((sum, row) => sum + row.leads, 0);
  return { visits, leads, conversionRate: conversionRate(leads, visits), recordCount: records.length };
}

function group(records: PreparedRecord[], dimension: "source" | "brand" | "brandSource"): LeadConversionGroup[] {
  const groups = new Map<string, PreparedRecord[]>();
  for (const record of records) {
    const key = dimension === "brandSource" ? JSON.stringify([record.brand, record.source]) : dimensionKey(record[dimension]);
    const rows = groups.get(key) ?? [];
    rows.push(record);
    groups.set(key, rows);
  }
  return [...groups].map(([key, rows]) => ({
    ...totals(rows), key,
    label: dimension === "brandSource" ? `${rows[0].brand} · ${rows[0].source}` : rows[0][dimension],
    brand: dimension === "source" ? "" : rows[0].brand,
    source: dimension === "brand" ? "" : rows[0].source,
    sourceLabels: [...new Set(rows.flatMap((row) => row.sourceLabels))].sort(compareLabel),
    domains: [...new Set(rows.map((row) => row.domain.trim()).filter(Boolean))].sort(compareLabel),
    brandCount: new Set(rows.map((row) => row.brand)).size,
    sourceCount: new Set(rows.map((row) => row.source)).size,
  })).sort((a, b) => b.visits - a.visits || compareLabel(a.label, b.label));
}

function options(records: PreparedRecord[], dimension: "source" | "brand"): LeadConversionOption[] {
  return [...new Set(records.map((row) => row[dimension]))].sort(compareLabel).map((label) => ({ label, value: dimensionKey(label) }));
}

export function buildLeadConversionReport(records: LeadConversionRecord[], filters: LeadConversionFilters) {
  const prepared = records.map((record) => prepare(record));
  const visibleSources = filters.visibleSources === undefined ? null : new Set(filters.visibleSources);
  const monthRows = prepared.filter((row): row is PreparedRecord => row !== null && row.date.startsWith(`${filters.monthKey}-`) && (!visibleSources || visibleSources.has(row.source)));
  const matchesDimensions = (row: PreparedRecord) => (filters.brand === "all" || dimensionKey(row.brand) === filters.brand) &&
    (filters.source === "all" || dimensionKey(row.source) === filters.source);
  const knownCityRows = monthRows.filter((row) => (row.city === "МСК" || row.city === "СПБ") && matchesDimensions(row));
  const scopedRows = monthRows.filter((row) => (row.city === "МСК" || row.city === "СПБ") && (filters.scope === "Все" || row.city === filters.scope));
  const selected = scopedRows.filter(matchesDimensions);
  const unknown = monthRows.filter((row) => row.city === "Не определён" && matchesDimensions(row));
  const knownTotals = totals(knownCityRows);
  const unknownTotals = totals(unknown);
  return {
    totals: totals(selected),
    bySource: group(selected, "source"),
    byBrand: group(selected, "brand"),
    byBrandSource: group(selected, "brandSource"),
    unknownCity: { totals: unknownTotals, bySource: group(unknown, "source"), byBrand: group(unknown, "brand"), byBrandSource: group(unknown, "brandSource") },
    cityCoverage: { visitsShare: conversionRate(knownTotals.visits, knownTotals.visits + unknownTotals.visits), leadsShare: conversionRate(knownTotals.leads, knownTotals.leads + unknownTotals.leads) },
    // Unknown-city dimensions remain selectable so their full breakdown can be inspected.
    options: { brands: options(monthRows.filter((row) => row.city === "Не определён" || filters.scope === "Все" || row.city === filters.scope), "brand"), sources: options(monthRows.filter((row) => row.city === "Не определён" || filters.scope === "Все" || row.city === filters.scope), "source") },
    invalidRows: prepared.filter((row) => row === null).length,
  };
}

export function sortLeadConversionRows(rows: LeadConversionGroup[], key: LeadConversionSortKey, direction: LeadConversionSortDirection): LeadConversionGroup[] {
  return [...rows].sort((a, b) => {
    const aValue = a[key];
    const bValue = b[key];
    if (aValue === null) return bValue === null ? compareLabel(a.label, b.label) : 1;
    if (bValue === null) return -1;
    const comparison = typeof aValue === "string" && typeof bValue === "string" ? compareLabel(aValue, bValue) : Number(aValue) - Number(bValue);
    return comparison * (direction === "asc" ? 1 : -1) || compareLabel(a.label, b.label);
  });
}

export function leadConversionRefreshRange(monthKey: string, todayIso: string): { fromDate: string; toDate: string } | null {
  if (!/^\d{4}-\d{2}$/.test(monthKey) || !validDate(`${monthKey}-01`) || !validDate(todayIso)) return null;
  const fromDate = `${monthKey}-01`;
  if (fromDate > todayIso) return null;
  const [year, month] = monthKey.split("-").map(Number);
  const monthEnd = new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);
  return { fromDate, toDate: monthEnd < todayIso ? monthEnd : todayIso };
}

/** This is a visible volume guardrail, not a significance or confidence threshold. */
export const LEAD_CONVERSION_DIAGNOSTIC_MIN_VISITS = 100;

function daysInMonth(monthKey: string): number {
  const [year, month] = monthKey.split("-").map(Number);
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function monthDates(monthKey: string): string[] {
  return Array.from({ length: daysInMonth(monthKey) }, (_, index) => `${monthKey}-${String(index + 1).padStart(2, "0")}`);
}

function importMoscowDate(updatedAt: string): string | null {
  // An explicit offset is required: parsing a local timestamp would depend on the viewer's timezone.
  const timestampText = String(updatedAt ?? "").trim();
  if (!/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(timestampText) ||
    !validDate(timestampText.slice(0, 10))) return null;
  const timestamp = Date.parse(timestampText);
  if (!Number.isFinite(timestamp)) return null;
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Moscow", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(timestamp));
  return ["year", "month", "day"].map((type) => parts.find((part) => part.type === type)?.value).join("-");
}

function confirmedHistoryDates(months: LeadConversionMonthCoverage[], todayIso: string): Set<string> {
  const dates = new Set<string>();
  if (!validDate(todayIso)) return dates;
  for (const month of months) {
    if (!validDate(`${month.monthKey}-01`)) continue;
    const importDate = importMoscowDate(month.updatedAt);
    if (!importDate) continue;
    for (const range of month.ranges ?? []) {
      // A malformed state entry cannot confirm another month or an impossible day.
      if (!validDate(range.fromDate) || !validDate(range.toDate) || range.fromDate > range.toDate ||
        !range.fromDate.startsWith(`${month.monthKey}-`) || !range.toDate.startsWith(`${month.monthKey}-`)) continue;
      // A day imported while still in progress stays partial until a later refresh confirms it.
      for (const date of monthDates(month.monthKey)) if (date >= range.fromDate && date <= range.toDate && date < todayIso && date < importDate) dates.add(date);
    }
  }
  return dates;
}

// API snapshots are immutable. Reuse only source preparation; dates and filters are evaluated afresh.
// Weak keys release the old prepared copy when a refresh replaces the source array.
const preparedHistoryCache = new WeakMap<readonly LeadConversionHistoryRecord[], readonly PreparedRecord[]>();

function prepareHistory(records: readonly LeadConversionHistoryRecord[], filters: LeadConversionFilters, todayIso: string): PreparedRecord[] {
  if (!validDate(todayIso)) return [];
  let prepared = preparedHistoryCache.get(records);
  if (!prepared) {
    const dimensions = new Map<string, { brand: string; source: string }>();
    prepared = records.map((record) => prepare(record, dimensions)).filter((row): row is PreparedRecord => row !== null);
    preparedHistoryCache.set(records, prepared);
  }
  const visibleSources = filters.visibleSources === undefined ? null : new Set(filters.visibleSources);
  return prepared.filter((row) => row.date < todayIso &&
    (!visibleSources || visibleSources.has(row.source)) &&
    (row.city === "Не определён" || filters.scope === "Все" || row.city === filters.scope));
}

function matchesConversionDimensions(row: PreparedRecord, filters: LeadConversionFilters, includeBrand = true): boolean {
  return (!includeBrand || filters.brand === "all" || dimensionKey(row.brand) === filters.brand) &&
    (filters.source === "all" || dimensionKey(row.source) === filters.source);
}

/** Saved, confirmed history only. Missing periods remain null; an imported empty period is a real zero. */
export function buildLeadConversionAnnual(records: readonly LeadConversionHistoryRecord[], months: LeadConversionMonthCoverage[], filters: LeadConversionFilters, todayIso: string) {
  const prepared = prepareHistory(records, filters, todayIso);
  const dates = confirmedHistoryDates(months, todayIso);
  const selected = prepared.filter((row) => (row.city === "МСК" || row.city === "СПБ") && matchesConversionDimensions(row, filters));
  const years = [...new Set([
    ...prepared.map((row) => Number(row.date.slice(0, 4))),
    ...months.filter((month) => validDate(`${month.monthKey}-01`) && `${month.monthKey}-01` < todayIso).map((month) => Number(month.monthKey.slice(0, 4))),
  ])].sort((a, b) => b - a);
  const rows: LeadConversionAnnualRow[] = years.map((year) => {
    const monthRows: LeadConversionAnnualMonthRow[] = Array.from({ length: 12 }, (_, index) => {
      const monthKey = `${year}-${String(index + 1).padStart(2, "0")}`;
      const calendarDates = monthDates(monthKey);
      const covered = calendarDates.filter((date) => dates.has(date));
      const included = selected.filter((row) => row.date.startsWith(`${monthKey}-`) && dates.has(row.date));
      const values = totals(included);
      return {
        monthKey,
        visits: covered.length ? values.visits : null,
        leads: covered.length ? values.leads : null,
        conversionRate: covered.length ? values.conversionRate : null,
        recordCount: covered.length ? values.recordCount : null,
        coveredDays: covered.length,
        expectedDays: validDate(todayIso) ? calendarDates.filter((date) => date < todayIso).length : 0,
        isComplete: covered.length === calendarDates.length,
        dates: covered,
      };
    });
    const covered = monthRows.flatMap((month) => month.dates);
    const values = totals(selected.filter((row) => row.date.startsWith(`${year}-`) && dates.has(row.date)));
    return {
      year,
      visits: covered.length ? values.visits : null,
      leads: covered.length ? values.leads : null,
      conversionRate: covered.length ? values.conversionRate : null,
      recordCount: covered.length ? values.recordCount : null,
      completedMonths: monthRows.filter((month) => month.isComplete).length,
      coveredDays: covered.length,
      expectedDays: monthRows.reduce((sum, month) => sum + month.expectedDays, 0),
      fromDate: covered[0] ?? null,
      toDate: covered[covered.length - 1] ?? null,
      dates: covered,
      coverageUnknown: selected.some((row) => row.date.startsWith(`${year}-`) && !dates.has(row.date)),
      months: monthRows,
    };
  });
  return {
    rows,
    years,
    availableDates: [...dates].sort(),
    options: { brands: options(prepared, "brand"), sources: options(prepared, "source") },
    coverageUnknown: rows.some((row) => row.coverageUnknown),
  };
}

function diagnosticKey(row: PreparedRecord): string {
  return JSON.stringify([row.city, row.brand, row.source]);
}

function diagnosticGroups(records: PreparedRecord[]): Map<string, PreparedRecord[]> {
  const groups = new Map<string, PreparedRecord[]>();
  for (const row of records) {
    const key = diagnosticKey(row);
    const rows = groups.get(key) ?? [];
    rows.push(row);
    groups.set(key, rows);
  }
  return groups;
}

function diagnosticRow(key: string, current: PreparedRecord[], baseline: PreparedRecord[]): LeadConversionDiagnosticRow {
  const reference = current[0] ?? baseline[0];
  const actual = totals(current);
  const previous = totals(baseline);
  // Roistat attribution rows are not individual funnel cohorts. Interpret the summed comparison bases.
  const anomalous = actual.leads > actual.visits || previous.leads > previous.visits;
  let status: LeadConversionDiagnosticStatus;
  let deltaPp: number | null = null;
  let hypotheticalLeadGap: number | null = null;
  if (anomalous) status = "anomaly";
  else if (!baseline.length || previous.visits === 0) status = "no-baseline";
  else if (actual.visits < LEAD_CONVERSION_DIAGNOSTIC_MIN_VISITS || previous.visits < LEAD_CONVERSION_DIAGNOSTIC_MIN_VISITS) status = "insufficient";
  else {
    deltaPp = actual.conversionRate! - previous.conversionRate!;
    hypotheticalLeadGap = Math.max(0, actual.visits * previous.leads / previous.visits - actual.leads);
    status = Math.abs(deltaPp) < 1e-10 ? "stable" : deltaPp < 0 ? "decline" : "improved";
  }
  return {
    key,
    city: reference.city as "МСК" | "СПБ",
    brand: reference.brand,
    source: reference.source,
    currentVisits: actual.visits,
    currentLeads: actual.leads,
    currentRate: actual.conversionRate,
    baselineVisits: previous.visits,
    baselineLeads: previous.leads,
    baselineRate: previous.conversionRate,
    baselineBrandCount: new Set(baseline.map((row) => row.brand)).size,
    deltaPp,
    hypotheticalLeadGap,
    status,
  };
}

function sortDiagnostics(rows: LeadConversionDiagnosticRow[]): LeadConversionDiagnosticRow[] {
  return rows.sort((a, b) => (b.hypotheticalLeadGap ?? -1) - (a.hypotheticalLeadGap ?? -1) ||
    b.currentVisits - a.currentVisits || compareLabel(`${a.brand} ${a.source}`, `${b.brand} ${b.source}`));
}

/** Two descriptive comparisons, without significance claims or causal "lost leads" estimates. */
export function buildLeadConversionDiagnostics(records: readonly LeadConversionHistoryRecord[], months: LeadConversionMonthCoverage[], filters: LeadConversionFilters, todayIso: string) {
  const confirmedDates = confirmedHistoryDates(months, todayIso);
  const prepared = prepareHistory(records, filters, todayIso).filter((row) =>
    (row.city === "МСК" || row.city === "СПБ") && confirmedDates.has(row.date) && matchesConversionDimensions(row, filters, false));
  const currentDates = [...confirmedDates].filter((date) => date.startsWith(`${filters.monthKey}-`)).sort();
  const [year, month] = filters.monthKey.split("-").map(Number);
  const validMonth = validDate(`${filters.monthKey}-01`);
  const previousMonth = validMonth ? new Date(Date.UTC(year, month - 2, 1)).toISOString().slice(0, 7) : "";
  const currentPairs = currentDates.filter((date) => confirmedDates.has(`${previousMonth}-${date.slice(8)}`));
  const previousDates = currentPairs.map((date) => `${previousMonth}-${date.slice(8)}`);
  const pairedCurrentDates = new Set(currentPairs);
  const pairedPreviousDates = new Set(previousDates);
  const selectedBrand = (row: PreparedRecord) => matchesConversionDimensions(row, filters);
  const previousCurrent = diagnosticGroups(prepared.filter((row) => pairedCurrentDates.has(row.date) && selectedBrand(row)));
  const previousBaseline = diagnosticGroups(prepared.filter((row) => pairedPreviousDates.has(row.date) && selectedBrand(row)));
  const previousKeys = [...new Set([...previousCurrent.keys(), ...previousBaseline.keys()])];
  const previousRows = previousKeys.map((key) => diagnosticRow(key, previousCurrent.get(key) ?? [], previousBaseline.get(key) ?? []));
  const currentSet = new Set(currentDates);
  const peerPool = prepared.filter((row) => currentSet.has(row.date));
  const peerCurrent = diagnosticGroups(peerPool.filter(selectedBrand));
  const peers = [...peerCurrent].map(([key, current]) => {
    const reference = current[0];
    const baseline = peerPool.filter((row) => row.city === reference.city && row.source === reference.source && row.brand !== reference.brand);
    return diagnosticRow(key, current, baseline);
  });
  return {
    previous: {
      rows: sortDiagnostics(previousRows),
      dayCount: currentPairs.length,
      currentDates: currentPairs,
      previousDates,
      fromMonth: previousMonth,
      toMonth: filters.monthKey,
      minVisits: LEAD_CONVERSION_DIAGNOSTIC_MIN_VISITS,
    },
    peers: {
      rows: sortDiagnostics(peers),
      dayCount: currentDates.length,
      currentDates,
      minVisits: LEAD_CONVERSION_DIAGNOSTIC_MIN_VISITS,
    },
  };
}

/** Absolute month totals and changes over matched confirmed day numbers are deliberately separate. */
export function buildLeadConversionMonthly(records: readonly LeadConversionHistoryRecord[], months: LeadConversionMonthCoverage[], filters: LeadConversionFilters, todayIso: string, settings: LeadConversionMonthlyOptions) {
  const { year, dimension, metric } = settings;
  const earliestMonth = "2026-04";
  const confirmedDates = confirmedHistoryDates(months, todayIso);
  const monthKeys = Number.isInteger(year) && year >= 1000 && year <= 9999
    ? Array.from({ length: 12 }, (_, index) => `${year}-${String(index + 1).padStart(2, "0")}`).filter((monthKey) => monthKey >= earliestMonth)
    : [];
  const columns = monthKeys.map((monthKey) => {
    const calendarDates = monthDates(monthKey);
    const dates = calendarDates.filter((date) => confirmedDates.has(date));
    return {
      monthKey,
      coveredDays: dates.length,
      expectedDays: validDate(todayIso) ? calendarDates.filter((date) => date < todayIso).length : 0,
      isComplete: dates.length === calendarDates.length,
    };
  });
  const pairedDates = monthKeys.map((monthKey) => {
    const [calendarYear, month] = monthKey.split("-").map(Number);
    const previousMonthKey = new Date(Date.UTC(calendarYear, month - 2, 1)).toISOString().slice(0, 7);
    const currentDates = previousMonthKey < earliestMonth ? [] : monthDates(monthKey).filter((date) =>
      confirmedDates.has(date) && confirmedDates.has(`${previousMonthKey}-${date.slice(8)}`));
    const previousDates = currentDates.map((date) => `${previousMonthKey}-${date.slice(8)}`);
    return { previousMonthKey, currentDates, previousDates, currentSet: new Set(currentDates), previousSet: new Set(previousDates) };
  });
  const visibleMonths = new Set(monthKeys);
  const baselineDates = new Set(pairedDates.flatMap((pair) => pair.previousDates));
  const neededMonths = new Set([...monthKeys, ...pairedDates.filter((pair) => pair.currentDates.length > 0).map((pair) => pair.previousMonthKey)]);
  const prepared = prepareHistory(records, filters, todayIso).filter((row) =>
    (row.city === "МСК" || row.city === "СПБ") && confirmedDates.has(row.date) &&
    neededMonths.has(row.date.slice(0, 7)) && matchesConversionDimensions(row, filters));
  const groups = new Map<string, PreparedRecord[]>();
  const visibleLabels = new Set<string>();
  for (const record of prepared) {
    const label = record[dimension];
    // Keep a vanished prior-period category visible when the current matching days are confirmed zeros.
    if (visibleMonths.has(record.date.slice(0, 7)) || baselineDates.has(record.date)) visibleLabels.add(label);
    const values = groups.get(label) ?? [];
    values.push(record);
    groups.set(label, values);
  }
  const valuesForMetric = (values: LeadConversionTotals) => values[metric];
  const rows: LeadConversionMonthlyRow[] = [...visibleLabels].map((label) => {
    const group = groups.get(label)!;
    const cells = columns.map((column, index): LeadConversionMonthlyCell => {
      const monthRows = group.filter((row) => row.date.startsWith(`${column.monthKey}-`));
      const actual = totals(monthRows);
      const pair = pairedDates[index];
      let comparison: LeadConversionMonthlyComparison | null = null;
      if (pair.currentDates.length) {
        const current = totals(monthRows.filter((row) => pair.currentSet.has(row.date)));
        const previous = totals(group.filter((row) => pair.previousSet.has(row.date)));
        const currentValue = valuesForMetric(current);
        const previousValue = valuesForMetric(previous);
        const delta = currentValue === null || previousValue === null ? null : currentValue - previousValue;
        comparison = {
          previousMonthKey: pair.previousMonthKey,
          currentValue,
          previousValue,
          delta,
          relativeChange: delta !== null && previousValue !== null && previousValue !== 0 ? delta / previousValue * 100 : null,
          dayCount: pair.currentDates.length,
          currentDates: pair.currentDates,
          previousDates: pair.previousDates,
          currentVisits: current.visits,
          currentLeads: current.leads,
          previousVisits: previous.visits,
          previousLeads: previous.leads,
        };
      }
      return {
        monthKey: column.monthKey,
        visits: column.coveredDays ? actual.visits : null,
        leads: column.coveredDays ? actual.leads : null,
        conversionRate: column.coveredDays ? actual.conversionRate : null,
        value: column.coveredDays ? valuesForMetric(actual) : null,
        comparison,
      };
    });
    return { key: dimensionKey(label), label, cells };
  }).sort((a, b) => b.cells.reduce((sum, cell) => sum + (cell.visits ?? 0), 0) - a.cells.reduce((sum, cell) => sum + (cell.visits ?? 0), 0) || compareLabel(a.label, b.label));
  return { year, dimension, metric, months: columns, rows };
}
