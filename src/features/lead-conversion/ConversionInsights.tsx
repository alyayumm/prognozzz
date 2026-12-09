import { ChevronDown, TrendingDown, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import type { LeadConversionSnapshot } from "../../api/leadConversionApi";
import { buildLeadConversionAnnual, buildLeadConversionDiagnostics, type LeadConversionFilters } from "../../lib/leadConversion";

type History = NonNullable<LeadConversionSnapshot["history"]>;
type Annual = ReturnType<typeof buildLeadConversionAnnual>;
type Diagnostics = ReturnType<typeof buildLeadConversionDiagnostics>;
type DiagnosticRow = Diagnostics["previous"]["rows"][number];
const count = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const scenarioCount = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 });
const number = (value: number | null) => value === null ? "—" : count.format(value);
const rate = (value: number | null) => value === null ? "—" : `${decimal.format(value)}%`;
const delta = (value: number | null) => value === null ? "—" : `${value > 0 ? "+" : ""}${decimal.format(value)} п.п.`;
const shortDate = (value: string) => `${value.slice(8, 10)}.${value.slice(5, 7)}`;
const monthTitle = (monthKey: string) => new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${monthKey}-01T00:00:00Z`)).replace(" г.", "");

export function ConversionAnnualSummary({ summary }: { summary: Annual }) {
  return <section className="analytics-panel conversion-annual" aria-label="Свод конверсии по годам">
    <div className="lead-conversion-panel-head"><h2>Свод по годам</h2><p>Переходы, лиды и общая конверсия с учётом выбранного города, бренда и источника.</p></div>
    {summary.rows.length ? <div className="lead-conversion-table-scroll" role="region" tabIndex={0} aria-label="Годовая конверсия и покрытие">
      <table className="lead-conversion-table conversion-annual-table"><caption className="lead-conversion-sr-only">Годовые итоги Roistat по доступным завершённым дням.</caption>
        <thead><tr><th scope="col">Год</th><th scope="col">Покрытие</th><th scope="col">Переходы</th><th scope="col">Лиды</th><th scope="col">CR, %</th></tr></thead>
        <tbody>{summary.rows.map((row) => <tr key={row.year} className="conversion-annual-year"><th scope="row"><strong>{row.year}</strong></th>
            <td className="conversion-coverage"><strong>{row.coveredDays} из {row.expectedDays} дней</strong><small>{row.completedMonths} полных мес.{row.fromDate && row.toDate ? ` · ${shortDate(row.fromDate)}–${shortDate(row.toDate)}` : " · нет подтверждённой загрузки"}</small></td>
            <td>{number(row.visits)}</td><td>{number(row.leads)}</td><td className="lead-conversion-rate-cell">{rate(row.conversionRate)}</td>
          </tr>
        )}</tbody>
      </table>
    </div> : <p className="conversion-note">Сохранённой истории для годового свода пока нет. Загрузите месяц кнопкой «Обновить Roistat».</p>}
    <p className="conversion-note">В своде только подтверждённые дни до вчерашнего по Москве. CR = сумма лидов / сумма переходов. Пропуски — «—»; неполные годы не сравниваются как полные.</p>
    {summary.years.length === 1 && <p className="conversion-note">В сохранённой выгрузке пока только {summary.years[0]} год. Данных других лет для сравнения нет.</p>}
    {summary.coverageUnknown && <p className="conversion-note">В истории есть строки без подтверждённого периода загрузки. Они не включены в годовые итоги и сравнения.</p>}
  </section>;
}

const statusLabels: Record<DiagnosticRow["status"], string> = {
  decline: "Ниже базы", stable: "Без изменения", improved: "Выше базы", insufficient: "Мало переходов", "no-baseline": "Нет базы", anomaly: "Проверить данные",
};

export function ConversionDiagnostics({ history, filters, todayIso, onSelect }: { history: History; filters: LeadConversionFilters; todayIso: string; onSelect: (brand: string, source: string) => void }) {
  const [comparison, setComparison] = useState<"previous" | "peers">("previous");
  const [direction, setDirection] = useState<"decline" | "improved">("decline");
  const [showAll, setShowAll] = useState(false);
  const diagnostics = useMemo(() => buildLeadConversionDiagnostics(history.records, history.months, filters, todayIso), [history, filters, todayIso]);
  const current = diagnostics[comparison];
  const findings = current.rows.filter((row) => row.status === direction).sort((a, b) => direction === "decline" ? (b.hypotheticalLeadGap ?? 0) - (a.hypotheticalLeadGap ?? 0) : (b.deltaPp ?? 0) - (a.deltaPp ?? 0));
  const insufficient = current.rows.filter((row) => row.status === "insufficient").length;
  const comparable = current.rows.filter((row) => row.status === "decline" || row.status === "stable" || row.status === "improved").length;
  const visible = showAll ? findings : findings.slice(0, 5);
  return <section className="analytics-panel conversion-diagnostics" aria-label="Аналитика роста и снижения конверсии">
    <div className="lead-conversion-panel-head"><h2>Где меняется конверсия</h2><p>{monthTitle(filters.monthKey)} · {filters.scope === "Все" ? "МСК + СПБ, города сравниваются отдельно" : filters.scope}</p></div>
    <div className="conversion-comparison-switch conversion-direction-switch" role="group" aria-label="Направление изменения конверсии">
      <button type="button" aria-pressed={direction === "decline"} onClick={() => { setDirection("decline"); setShowAll(false); }}><TrendingDown size={14} />Просадки</button>
      <button type="button" aria-pressed={direction === "improved"} onClick={() => { setDirection("improved"); setShowAll(false); }}><TrendingUp size={14} />Рост</button>
    </div>
    <div className="conversion-comparison-switch" role="group" aria-label="База сравнения конверсии">
      <button type="button" aria-pressed={comparison === "previous"} onClick={() => { setComparison("previous"); setShowAll(false); }}>К прошлому месяцу</button>
      <button type="button" aria-pressed={comparison === "peers"} onClick={() => { setComparison("peers"); setShowAll(false); }}>К другим брендам</button>
    </div>
    <p className="conversion-note">{comparison === "previous" ? `Та же связка «бренд × источник». ${monthTitle(diagnostics.previous.fromMonth)} → ${monthTitle(diagnostics.previous.toMonth)}: ${current.dayCount} одинаковых номеров дней с подтверждённой загрузкой.` : `Другие бренды того же города и источника, без самого бренда в базе. ${current.dayCount} подтверждённых дней.`} Сегодня не включено.</p>
    <div className="conversion-diagnostic-status" aria-live="polite"><strong>{findings.length ? `Связок ${direction === "decline" ? "ниже" : "выше"} базы: ${findings.length}` : comparable ? `На сопоставимом объёме ${direction === "decline" ? "просадок" : "роста"} не найдено` : "Пока недостаточно данных для выводов"}</strong><span>Сравнимых связок: {comparable} · мало переходов: {insufficient}</span></div>
    {visible.length > 0 && <ol className="conversion-findings">{visible.map((row) => <li key={row.key}>
      <div className="conversion-finding-heading"><div><h3>{row.brand}</h3><span>{row.source}</span></div><strong className={direction === "improved" ? "conversion-finding-positive" : undefined}>{direction === "decline" ? <TrendingDown size={15} aria-hidden="true" /> : <TrendingUp size={15} aria-hidden="true" />}{delta(row.deltaPp)}</strong></div>
      <p>Конверсия {direction === "decline" ? "ниже" : "выше"} {comparison === "previous" ? "прошлого месяца" : "остальных брендов"}: <strong>{rate(row.currentRate)}</strong> против <strong>{rate(row.baselineRate)}</strong>.</p>
      <div className="conversion-finding-counts"><span>Сейчас: <strong>{number(row.currentLeads)}</strong> лидов / <strong>{number(row.currentVisits)}</strong> переходов</span><span>{comparison === "previous" ? "Раньше" : `База (${row.baselineBrandCount} брендов)`}: <strong>{number(row.baselineLeads)}</strong> / <strong>{number(row.baselineVisits)}</strong></span></div>
      <div className="conversion-finding-action">{direction === "decline" && <small>При CR базы было бы на {scenarioCount.format(row.hypotheticalLeadGap ?? 0)} лидов больше. Это сценарий, не подтверждённые потери.</small>}<button type="button" className="ghost-button" onClick={() => onSelect(JSON.stringify(row.brand), JSON.stringify(row.source))}>Показать связку</button></div>
    </li>)}</ol>}
    {!visible.length && <p className="conversion-note">{current.dayCount === 0 ? "Нет общих подтверждённых дней для сравнения. Загрузите нужный месяц из Roistat." : !comparable ? "Для вывода нужно не менее 100 переходов у связки и у базы. Доступные цифры можно посмотреть ниже." : `На достаточном объёме ${direction === "decline" ? "просадок" : "роста"} относительно выбранной базы нет. Все значения — в деталях ниже.`}</p>}
    {!showAll && findings.length > 5 && <button className="select-button" type="button" onClick={() => setShowAll(true)}>Показать все {direction === "decline" ? "просадки" : "случаи роста"} ({findings.length})</button>}
    <details className="conversion-diagnostic-details"><summary>Все сравнения и правила расчёта <ChevronDown size={15} /></summary>
      <p className="conversion-note">Минимум 100 переходов с обеих сторон — порог отображения сигнала, не статистическая значимость. Изменение показано в процентных пунктах. У каждого бренда своя аудитория; разница не устанавливает причину. Заявки здесь — по учёту Roistat: при смене CRM проверьте их передачу в Roistat, разметку источника и путь заявки. Если в итогах связки или базы лидов больше, чем переходов, сравнение требует проверки и не даёт сигнала.</p>
      {current.currentDates.length > 0 && <p className="conversion-note">Дни выбранного месяца: {current.currentDates.map((date) => shortDate(date)).join(", ")}.{comparison === "previous" && diagnostics.previous.previousDates.length > 0 ? ` Дни базы: ${diagnostics.previous.previousDates.map((date) => shortDate(date)).join(", ")}.` : ""}</p>}
      <DiagnosticTable rows={current.rows} comparison={comparison} />
    </details>
  </section>;
}

function DiagnosticTable({ rows, comparison }: { rows: DiagnosticRow[]; comparison: "previous" | "peers" }) {
  if (!rows.length) return <p className="conversion-note">В выбранном срезе нет связок с подтверждённой загрузкой.</p>;
  return <div className="lead-conversion-table-scroll" role="region" tabIndex={0} aria-label="Все сравнения конверсии"><table className="lead-conversion-table conversion-diagnostic-table"><caption className="lead-conversion-sr-only">Все бренды и источники, текущая конверсия и база сравнения</caption><thead><tr><th scope="col">Бренд / источник</th><th scope="col">Сейчас: лиды / переходы</th><th scope="col">CR сейчас</th><th scope="col">{comparison === "previous" ? "Раньше" : "Другие бренды"}: лиды / переходы</th><th scope="col">CR базы</th><th scope="col">Δ, п.п.</th><th scope="col">Сигнал</th></tr></thead><tbody>{rows.map((row) => <tr key={row.key}><th scope="row"><strong>{row.brand}</strong><small>{row.source}</small></th><td>{number(row.currentLeads)} / {number(row.currentVisits)}</td><td>{rate(row.currentRate)}</td><td>{number(row.baselineLeads)} / {number(row.baselineVisits)}</td><td>{rate(row.baselineRate)}</td><td className={row.status === "decline" ? "conversion-negative" : ""}>{delta(row.deltaPp)}</td><td>{statusLabels[row.status]}</td></tr>)}</tbody></table></div>;
}
