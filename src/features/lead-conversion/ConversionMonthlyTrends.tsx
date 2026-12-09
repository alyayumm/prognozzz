import { useMemo, useState } from "react";
import type { LeadConversionSnapshot } from "../../api/leadConversionApi";
import { buildLeadConversionMonthly, type LeadConversionFilters } from "../../lib/leadConversion";

type History = NonNullable<LeadConversionSnapshot["history"]>;
type Metric = "conversionRate" | "visits" | "leads";
type Monthly = ReturnType<typeof buildLeadConversionMonthly>;
type Cell = Monthly["rows"][number]["cells"][number];
const counts = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const decimals = new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const metricLabels: Record<Metric, string> = { conversionRate: "Конверсия, %", visits: "Переходы", leads: "Лиды" };
const monthLabel = (key: string) => new Intl.DateTimeFormat("ru-RU", { month: "long", timeZone: "UTC" }).format(new Date(`${key}-01T00:00:00Z`));
const valueLabel = (value: number | null, metric: Metric) => value === null ? "—" : metric === "conversionRate" ? `${decimals.format(value)}%` : counts.format(value);
const changeLabel = (cell: Cell, metric: Metric) => {
  const delta = cell.comparison?.delta;
  if (delta === undefined || delta === null) return cell.comparison && metric === "conversionRate" ? "нет CR" : "нет базы";
  if (Math.abs(delta) < 1e-10) return "без изменений";
  return `${delta > 0 ? "↑ +" : "↓ −"}${metric === "conversionRate" ? `${decimals.format(Math.abs(delta))} п.п.` : counts.format(Math.abs(delta))}`;
};
function cellDescription(label: string, cell: Cell, metric: Metric): string {
  const base = `${label}, ${monthLabel(cell.monthKey)}: ${valueLabel(cell.value, metric)}. ${cell.visits === null ? "Нет подтверждённой загрузки." : `${counts.format(cell.visits)} переходов, ${counts.format(cell.leads ?? 0)} лидов, CR ${valueLabel(cell.conversionRate, "conversionRate")}.`}`;
  const comparison = cell.comparison;
  return comparison ? `${base} За ${comparison.dayCount} одинаковых номеров дней: ${valueLabel(comparison.currentValue, metric)} против ${valueLabel(comparison.previousValue, metric)} в предыдущем месяце. ${changeLabel(cell, metric)}.` : `${base} Нет сопоставимой базы прошлого месяца.`;
}

export function ConversionMonthlyTrends({ history, filters, todayIso, years }: { history: History; filters: LeadConversionFilters; todayIso: string; years: number[] }) {
  const [dimension, setDimension] = useState<"source" | "brand">("source");
  const [metric, setMetric] = useState<Metric>("conversionRate");
  const [requestedYear, setYear] = useState(Number(filters.monthKey.slice(0, 4)));
  const [sort, setSort] = useState<"volume" | "decline" | "growth">("volume");
  const [showAll, setShowAll] = useState(false);
  const [selection, setSelection] = useState<{ key: string; monthKey: string } | null>(null);
  const availableYears = years.filter((year) => year >= 2026);
  const year = availableYears.includes(requestedYear) ? requestedYear : availableYears[0] ?? 2026;
  const report = useMemo(() => buildLeadConversionMonthly(history.records, history.months, filters, todayIso, { year, dimension, metric }), [history, filters, todayIso, year, dimension, metric]);
  const months = report.months.filter((month) => month.monthKey <= todayIso.slice(0, 7));
  const lastMonth = [...months].reverse().find((month) => month.coveredDays > 0)?.monthKey;
  const rows = useMemo(() => [...report.rows].sort((a, b) => {
    if (sort === "volume") return 0;
    const aDelta = a.cells.find((cell) => cell.monthKey === lastMonth)?.comparison?.delta ?? null;
    const bDelta = b.cells.find((cell) => cell.monthKey === lastMonth)?.comparison?.delta ?? null;
    if (aDelta === null) return bDelta === null ? 0 : 1;
    if (bDelta === null) return -1;
    return sort === "decline" ? aDelta - bDelta : bDelta - aDelta;
  }), [report.rows, sort, lastMonth]);
  const visibleRows = showAll ? rows : rows.slice(0, 15);
  const selectedRow = visibleRows.find((row) => row.key === selection?.key) ?? visibleRows[0];
  const selectedCell = selectedRow?.cells.find((cell) => cell.monthKey === (selection?.monthKey ?? lastMonth));

  return <section className="analytics-panel conversion-monthly" aria-label="Помесячная динамика источников и брендов">
    <div className="lead-conversion-panel-head"><h2>Динамика по месяцам</h2><p>Рост и спад по источникам или брендам. История начинается с апреля 2026 года.</p></div>
    <div className="conversion-month-controls">
      <div className="conversion-comparison-switch" role="group" aria-label="Разрез помесячной динамики">
        <button type="button" aria-pressed={dimension === "source"} onClick={() => { setDimension("source"); setSelection(null); setShowAll(false); }}>По источникам</button>
        <button type="button" aria-pressed={dimension === "brand"} onClick={() => { setDimension("brand"); setSelection(null); setShowAll(false); }}>По брендам</button>
      </div>
      <label><span>Показатель</span><select value={metric} onChange={(event) => setMetric(event.target.value as Metric)}>{Object.entries(metricLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
      <label><span>Год</span><select value={year} onChange={(event) => { setYear(Number(event.target.value)); setSelection(null); }}>{(availableYears.length ? availableYears : [year]).map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
      <label><span>Порядок строк</span><select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)}><option value="volume">По объёму переходов</option><option value="decline">Сначала снижение</option><option value="growth">Сначала рост</option></select></label>
    </div>
    <p className="conversion-note">Число — итог загруженных дней месяца. Стрелка — изменение к предыдущему месяцу по одинаковым дням. Город, бренд и источник берутся из фильтров выше.{sort !== "volume" && lastMonth ? ` Строки упорядочены по изменению за ${monthLabel(lastMonth)}.` : ""}</p>
    <div className="conversion-month-legend"><span className="conversion-up">↑ Рост</span><span className="conversion-down">↓ Снижение</span><span>— Нет данных</span><span>Нажмите значение для подробностей</span></div>
    {rows.length ? <>
      <div className="lead-conversion-table-scroll conversion-month-scroll" role="region" tabIndex={0} aria-label={`Динамика по ${dimension === "source" ? "источникам" : "брендам"}, ${metricLabels[metric]}, ${year}`}>
        <table className="conversion-month-table"><caption className="lead-conversion-sr-only">{metricLabels[metric]} помесячно. Стрелки показывают изменение за одинаковые дни соседних месяцев.</caption><thead><tr><th scope="col">{dimension === "source" ? "Источник" : "Бренд"}</th>{months.map((month) => <th scope="col" key={month.monthKey}><span>{monthLabel(month.monthKey)}</span><small>{month.coveredDays ? `${month.coveredDays}/${month.expectedDays} дн.${month.isComplete ? "" : " · част."}` : "нет загрузки"}</small></th>)}</tr></thead>
          <tbody>{visibleRows.map((row) => <tr key={row.key}><th scope="row">{row.label}</th>{months.map((month) => {
            const cell = row.cells.find((candidate) => candidate.monthKey === month.monthKey)!;
            const delta = cell.comparison?.delta;
            const direction = delta === undefined || delta === null || Math.abs(delta) < 1e-10 ? "" : delta > 0 ? "conversion-up" : "conversion-down";
            return <td key={month.monthKey}><button type="button" className={`conversion-month-cell ${direction}`} aria-pressed={selectedRow?.key === row.key && selectedCell?.monthKey === cell.monthKey} aria-label={cellDescription(row.label, cell, metric)} title={cellDescription(row.label, cell, metric)} onClick={() => setSelection({ key: row.key, monthKey: cell.monthKey })}><strong>{valueLabel(cell.value, metric)}</strong><small>{cell.value === null ? cell.visits === null ? "нет данных" : "нет переходов" : changeLabel(cell, metric)}</small></button></td>;
          })}</tr>)}</tbody>
        </table>
      </div>
      {!showAll && rows.length > 15 && <button className="select-button conversion-month-more" type="button" onClick={() => setShowAll(true)}>Показать все {rows.length} брендов</button>}
      {selectedRow && selectedCell && <div className="conversion-month-detail" aria-live="polite">
        <h3>{selectedRow.label} · {monthLabel(selectedCell.monthKey)} {year}</h3>
        <div className="conversion-month-facts"><span>Переходы <strong>{valueLabel(selectedCell.visits, "visits")}</strong></span><span>Лиды <strong>{valueLabel(selectedCell.leads, "leads")}</strong></span><span>Конверсия <strong>{valueLabel(selectedCell.conversionRate, "conversionRate")}</strong></span></div>
        {selectedCell.comparison ? <p>{selectedCell.comparison.delta === null ? "Для расчёта CR не хватает переходов в одном из периодов" : changeLabel(selectedCell, metric)} · За {selectedCell.comparison.dayCount} одинаковых номеров дней: <strong>{valueLabel(selectedCell.comparison.currentValue, metric)}</strong> против <strong>{valueLabel(selectedCell.comparison.previousValue, metric)}</strong> в предыдущем месяце.{selectedCell.comparison.relativeChange === null ? "" : ` Относительное изменение: ${decimals.format(selectedCell.comparison.relativeChange)}%.`}</p> : <p>{selectedCell.visits === null ? "Этот месяц не загружен. Пропуск не считается нулём." : "Для сравнения с предыдущим месяцем нет общих подтверждённых дней."}</p>}
        {selectedCell.comparison && <details><summary>Дни сравнения</summary><p>Сейчас: {selectedCell.comparison.currentDates.map((date) => `${date.slice(8)}.${date.slice(5, 7)}`).join(", ")}. Раньше: {selectedCell.comparison.previousDates.map((date) => `${date.slice(8)}.${date.slice(5, 7)}`).join(", ")}.</p></details>}
      </div>}
    </> : <p className="conversion-note">В выбранном году и срезе нет подтверждённых данных. Выберите другой бренд, источник или год.</p>}
  </section>;
}
