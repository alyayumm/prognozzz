import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import ts from 'typescript';

const source = readFileSync(new URL('../src/lib/leadConversion.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
}).outputText;
const { buildLeadConversionReport, buildLeadConversionAnnual, buildLeadConversionDiagnostics, buildLeadConversionMonthly, sortLeadConversionRows, conversionRate, leadConversionRefreshRange, groupLeadConversionSource, LEAD_CONVERSION_VISIBLE_SOURCES } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);

const record = (id, visits, leads, overrides = {}) => ({
  id, date: '2026-10-15', city: 'МСК', brand: 'Тестовый бренд', domain: 'example.test', source: 'SEO', visits, leads, ...overrides,
});
const filters = { monthKey: '2026-10', scope: 'Все', brand: 'all', source: 'all' };

test('conversion totals divide summed leads by summed visits rather than averaging row rates', () => {
  const report = buildLeadConversionReport([record('a', 100, 10), record('b', 900, 9)], filters);
  assert.equal(report.totals.visits, 1000);
  assert.equal(report.totals.leads, 19);
  assert.equal(report.totals.conversionRate, 1.9);
  assert.equal(report.bySource[0].conversionRate, 1.9);
  assert.equal(conversionRate(1, 3000), 1 / 30);
});

test('zero denominator is unavailable while imported zero leads is a valid zero conversion', () => {
  assert.equal(conversionRate(5, 0), null);
  assert.equal(conversionRate(0, 200), 0);
  const report = buildLeadConversionReport([record('a', 0, 5), record('b', 200, 0, { source: 'Директ' })], filters);
  assert.equal(report.bySource.find((row) => row.label === 'Сайт').conversionRate, null);
  assert.equal(report.bySource.find((row) => row.label === 'Директ').conversionRate, 0);
});

test('Все totals contain Moscow and Petersburg once and keep unknown-city data separately inspectable', () => {
  const rows = [record('m', 100, 1), record('p', 200, 4, { city: 'СПБ' }), record('u', 300, 9, { city: 'Не определён', brand: 'Общий домен' })];
  const report = buildLeadConversionReport(rows, filters);
  assert.equal(report.totals.visits, 300);
  assert.equal(report.totals.leads, 5);
  assert.equal(report.unknownCity.totals.visits, 300);
  assert.equal(report.unknownCity.totals.leads, 9);
  assert.equal(report.unknownCity.byBrandSource[0].brand, 'Общий домен · город не определён');
  assert.equal(report.unknownCity.bySource[0].label, 'Сайт');
  assert.equal(report.unknownCity.bySource[0].visits, 300);
  assert.equal(report.unknownCity.byBrand[0].label, 'Общий домен · город не определён');
  assert.equal(report.unknownCity.byBrand[0].conversionRate, 3);
  assert.equal(report.cityCoverage.visitsShare, 50);
  assert.equal(report.cityCoverage.leadsShare, 5 / 14 * 100);
  assert.equal(buildLeadConversionReport(rows, { ...filters, scope: 'СПБ' }).totals.visits, 200);
  assert.equal(buildLeadConversionReport(rows, { ...filters, scope: 'СПБ' }).unknownCity.totals.visits, 300);
});

test('source grouping retains raw labels and unknown brands without redistributing visits or leads', () => {
  const report = buildLeadConversionReport([
    record('a', 100, 5, { source: 'yandex / organic' }),
    record('b', 50, 2, { source: 'SEO' }),
    record('c', 80, 3, { source: 'Мессенджеры', brand: '' }),
    record('d', 20, 1, { source: '', brand: '' }),
  ], filters);
  assert.deepEqual(report.bySource.map((row) => row.label).sort(), ['Сайт', 'Мессенджеры', 'Прочие / Нераспознанное'].sort());
  assert.equal(report.byBrand.find((row) => row.label === 'Бренд не определён').leads, 4);
  assert.equal(report.bySource.find((row) => row.label === 'Сайт').leads, 7);
  assert.deepEqual(report.bySource.find((row) => row.label === 'Сайт').sourceLabels, ['SEO', 'yandex / organic']);
  assert.equal(report.totals.leads, 11);
});

test('month, city, brand and source filters apply to the same observations before grouping', () => {
  const rows = [
    record('a', 100, 5),
    record('b', 1000, 80, { date: '2026-09-30' }),
    record('c', 300, 12, { city: 'СПБ' }),
    record('d', 500, 20, { brand: 'Другой' }),
    record('e', 700, 25, { source: 'Директ' }),
  ];
  const first = buildLeadConversionReport(rows, filters);
  const brand = first.options.brands.find((option) => option.label === 'Тестовый бренд · МСК').value;
  const source = first.options.sources.find((option) => option.label === 'Сайт').value;
  const report = buildLeadConversionReport(rows, { ...filters, scope: 'МСК', brand, source });
  assert.equal(report.totals.visits, 100);
  assert.equal(report.totals.leads, 5);
  assert.equal(report.byBrandSource.length, 1);
  assert.equal(report.totals.recordCount, 1);
});

test('invalid dates and negative or nonfinite counts do not masquerade as zero observations', () => {
  const rows = [record('ok', 10, 0), record('neg', -1, 3), record('inf', Infinity, 2), record('nan', 10, NaN), record('date', 100, 10, { date: '2026-10-32' })];
  const report = buildLeadConversionReport(rows, filters);
  assert.equal(report.totals.visits, 10);
  assert.equal(report.totals.recordCount, 1);
  assert.equal(report.invalidRows, 4);
});

test('numeric Google Sheets dimension cells retain their exact labels as text without crashing', () => {
  const report = buildLeadConversionReport([record('numeric', 80, 4, { brand: 2026, source: 42, domain: 120, city: 'Не определён' })], filters);
  assert.equal(report.unknownCity.byBrand[0].label, '2026 · город не определён');
  assert.equal(report.unknownCity.bySource[0].label, 'Прочие / Нераспознанное');
  assert.deepEqual(report.unknownCity.bySource[0].sourceLabels, ['42']);
  assert.deepEqual(report.unknownCity.byBrandSource[0].domains, ['120']);
  assert.equal(report.unknownCity.totals.conversionRate, 5);
});

test('table sorting keeps unavailable conversion last in either direction and does not mutate source rows', () => {
  const rows = buildLeadConversionReport([record('a', 100, 2, { source: 'SEO' }), record('b', 100, 5, { source: 'Директ' }), record('c', 0, 1, { source: 'ya' })], filters).bySource;
  const before = rows.map((row) => row.label);
  assert.deepEqual(sortLeadConversionRows(rows, 'conversionRate', 'desc').map((row) => row.label), ['Директ', 'Сайт', 'Яндекс Карты']);
  assert.deepEqual(sortLeadConversionRows(rows, 'conversionRate', 'asc').map((row) => row.label), ['Сайт', 'Директ', 'Яндекс Карты']);
  assert.deepEqual(rows.map((row) => row.label), before);
});

test('audited provider codes map to useful source groups without guessing ambiguous identifiers', () => {
  const cases = new Map([
    ['Яндекс Карты', ['ya', 'yk', 'ykart_msk', 'ykarty_spb', 'ykar2', 'Яндекс Карты', 'geoadv_maps', 'geoadv_yandex_maps', 'geoadv_organization_list', 'hermesspb_ykart_all', 'autodrivespb_ykart_all']],
    ['Гугл Карты', ['go', 'gkart_spb', 'Google Maps', 'Гугл Карты', 'izidrivespb_gkart_all', 'avtosityspb_gkart_all']],
    ['2ГИС', ['2gis', '2gis_msk', 'spb_2gis_all', '2ГИС', '2dqc', ':utm:2dqc', 'utm:2dqc']],
    ['Директ', ['geoadv_direct', 'direct8', 'direct9', 'direct17', 'yandex.direct', 'Яндекс Директ', 'Директ']],
    ['Сайт', ['SEO', 'google / organic', 'yandex / organic', 'yandex', ':utm:yandex', 'site', 'сайт', 'Визиты с сайтов', 'referals', 'referrals']],
    ['Справочники', ['yell.ru', ':utm:yell.ru', 'spravker', ':utm:spravker', 'autoschool-firmika.ru', ':autoschool-firmika.ru', ':utm:autoschool-firmika.ru', 'jsprav', 'jsprav.ru', ':utm:jsprav', ':utm:jsprav.ru']],
    ['Нейросети', ['perplexity', ':utm:perplexity', 'chatgpt.com', ':utm:chatgpt.com']],
    ['Инстаграм', ['ig', ':utm:ig', 'utm:ig']],
    ['Прямые визиты', ['Прямые\u00a0визиты', 'Direct visits', 'Direct traffic', 'Direct visits/traffic']],
    ['Мессенджеры', ['Telegram', 'WhatsApp', 'Viber', 'messengers', 'Мессенджеры', 'tg', 'wa']],
    ['ВКонтакте', ['VK', 'msk_vk', 'ВКонтакте']],
    ['Рек/кешбэк', ['кешбэк', 'cashback', 'Рек/кешбэк']],
    ['Прочие / Нераспознанное', ['ad', 'google', 'direct', '42', '169', 'unknown', 'nosource', 'unverified_channel']],
  ]);
  for (const [expected, inputs] of cases) for (const input of inputs) assert.equal(groupLeadConversionSource(input), expected, input);
});

test('confirmed website, directory and AI labels leave unknown without changing city totals or weighted conversion', () => {
  const input = [
    record('ya', 100, 5, { source: 'yandex' }),
    record('dir1', 40, 2, { source: 'yell.ru' }),
    record('dir2', 60, 1, { source: 'spravker', rawSource: ':utm:spravker' }),
    record('ai1', 30, 3, { source: 'chatgpt.com', rawSource: ':utm:chatgpt.com' }),
    record('ai2', 70, 1, { source: 'perplexity', city: 'СПБ' }),
    record('unknown-city', 20, 2, { source: ':utm:perplexity', city: 'Не определён' }),
    record('still-unknown', 10, 1, { source: 'ad' }),
    record('firmika', 10, 1, { source: ':autoschool-firmika.ru' }),
    record('jsprav', 10, 1, { source: 'jsprav.ru', rawSource: ':utm:jsprav' }),
    record('instagram', 20, 2, { source: 'ig' }),
    record('2gis-typo', 30, 3, { source: '2dqc', rawSource: 'utm:2dqc' }),
  ];
  const report = buildLeadConversionReport(input, filters);
  assert.equal(report.totals.visits, 380); assert.equal(report.totals.leads, 20);
  for (const dimension of ['bySource', 'byBrand', 'byBrandSource']) {
    assert.equal(report[dimension].reduce((n, row) => n + row.visits, 0), 380);
    assert.equal(report[dimension].reduce((n, row) => n + row.leads, 0), 20);
  }
  const directories = report.bySource.find(row => row.label === 'Справочники');
  assert.equal(directories.visits, 120); assert.equal(directories.leads, 5);
  assert.equal(directories.conversionRate, 5 / 120 * 100);
  assert.equal(report.bySource.find(row => row.label === 'Инстаграм').leads, 2);
  assert.equal(report.bySource.find(row => row.label === '2ГИС').leads, 3);
  const neural = report.bySource.find(row => row.label === 'Нейросети');
  assert.equal(neural.visits, 100); assert.equal(neural.leads, 4); assert.equal(neural.conversionRate, 4);
  assert.ok(neural.sourceLabels.includes(':utm:chatgpt.com'));
  assert.deepEqual(report.bySource.find(row => row.label === 'Прочие / Нераспознанное').sourceLabels, ['ad']);
  assert.equal(report.unknownCity.bySource[0].label, 'Нейросети');
  assert.equal(report.unknownCity.totals.visits, 20);
  const selected = report.options.sources.find(option => option.label === 'Нейросети').value;
  assert.equal(buildLeadConversionReport(input, { ...filters, source: selected }).totals.leads, 4);
  assert.equal(groupLeadConversionSource('yandex', 'direct8'), 'Директ');
});

test('brand labels separate the same school in Moscow and Petersburg and normalize only boundary city tokens', () => {
  const rows = [
    record('m1', 100, 10, { brand: 'АвтоДрайв_МСК', schoolId: 'm1' }),
    record('m2', 900, 9, { brand: 'МСК АвтоДрайв', schoolId: 'm1' }),
    record('p1', 200, 8, { brand: 'АвтоДрайв_СПб', city: 'СПБ', schoolId: 'p1' }),
    record('u1', 50, 1, { brand: 'ИзиДрайв', city: 'Не определён' }),
    record('inside', 30, 3, { brand: 'АвтоМСК' }),
  ];
  const report = buildLeadConversionReport(rows, filters);
  const moscow = report.byBrand.find((row) => row.label === 'АвтоДрайв · МСК');
  assert.equal(moscow.visits, 1000);
  assert.equal(moscow.leads, 19);
  assert.equal(moscow.conversionRate, 1.9);
  assert.equal(report.byBrand.find((row) => row.label === 'АвтоДрайв · СПБ').leads, 8);
  assert.ok(report.byBrand.some((row) => row.label === 'АвтоМСК · МСК'));
  assert.equal(report.unknownCity.byBrand[0].label, 'ИзиДрайв · город не определён');
  const brand = report.options.brands.find((option) => option.label === 'АвтоДрайв · СПБ').value;
  const school = buildLeadConversionReport(rows, { ...filters, brand });
  assert.equal(school.totals.visits, 200);
  assert.equal(school.totals.leads, 8);
  assert.equal(school.byBrandSource.length, 1);
});

test('raw direct codes hidden by brand display names remain paid Direct, and both original labels are inspectable', () => {
  const input = [
    record('brand8', 100, 10, { source: '[ИЗИ ДРАЙВ | Москва]', rawSource: 'direct8' }),
    record('brand9', 900, 9, { source: '[АВТО ДРАЙВ | Москва]', rawSource: 'direct9' }),
    record('directvisit', 250, 5, { source: 'Прямые\u00a0визиты' }),
  ];
  const report = buildLeadConversionReport(input, filters);
  const direct = report.bySource.find((row) => row.label === 'Директ');
  assert.equal(direct.visits, 1000);
  assert.equal(direct.leads, 19);
  assert.equal(direct.conversionRate, 1.9);
  assert.deepEqual(new Set(direct.sourceLabels), new Set(['direct8', 'direct9', '[ИЗИ ДРАЙВ | Москва]', '[АВТО ДРАЙВ | Москва]']));
  assert.equal(report.bySource.find((row) => row.label === 'Прямые визиты').visits, 250);
  assert.equal(report.totals.visits, 1250);
  const source = report.options.sources.find((option) => option.label === 'Директ').value;
  assert.equal(buildLeadConversionReport(input, { ...filters, source }).totals.leads, 19);
});

test('source grouping preserves totals and weighted rates across known/unknown city and brand-source slices', () => {
  const report = buildLeadConversionReport([
    record('m1', 100, 10, { source: 'ya' }), record('m2', 900, 9, { source: 'ykart_msk' }),
    record('s1', 250, 5, { source: 'google / organic', city: 'СПБ' }),
    record('u1', 400, 8, { source: 'go', city: 'Не определён' }),
    record('u2', 100, 7, { source: 'Google Maps', city: 'Не определён' }),
    record('u3', 50, 2, { source: '777', city: 'Не определён' }),
  ], filters);
  assert.equal(report.totals.visits, 1250);
  assert.equal(report.totals.leads, 24);
  assert.equal(report.bySource.reduce((sum, row) => sum + row.visits, 0), 1250);
  assert.equal(report.byBrandSource.reduce((sum, row) => sum + row.leads, 0), 24);
  assert.equal(report.unknownCity.bySource.reduce((sum, row) => sum + row.visits, 0), 550);
  assert.equal(report.unknownCity.byBrandSource.reduce((sum, row) => sum + row.leads, 0), 17);
  assert.equal(report.bySource.find((row) => row.label === 'Яндекс Карты').conversionRate, 1.9);
  assert.equal(report.unknownCity.bySource.find((row) => row.label === 'Гугл Карты').conversionRate, 3);
  assert.deepEqual(report.unknownCity.bySource.find((row) => row.label === 'Прочие / Нераспознанное').sourceLabels, ['777']);
});

const limitedSourceRows = [
  record('maps-a', 100, 10, { brand: 'Школа А', source: 'ya' }),
  record('maps-b', 900, 9, { brand: 'Школа А', source: 'ykart_msk' }),
  record('site-a', 200, 10, { brand: 'Школа А', source: 'SEO' }),
  record('direct-b', 50, 2, { brand: 'Школа Б', source: 'direct8', city: 'СПБ' }),
  record('hidden-known', 10000, 500, { brand: 'Скрытый бренд', source: 'Прямые визиты' }),
  record('visible-unknown', 80, 4, { brand: 'Без города', source: 'go', city: 'Не определён' }),
  record('hidden-unknown', 400, 60, { brand: 'Скрытый без города', source: 'Telegram', city: 'Не определён' }),
];

test('five-source visibility removes hidden channels before every KPI, option and known/unknown-city grouping', () => {
  assert.deepEqual(LEAD_CONVERSION_VISIBLE_SOURCES, ['Яндекс Карты', '2ГИС', 'Гугл Карты', 'Сайт', 'Директ']);
  const report = buildLeadConversionReport(limitedSourceRows, { ...filters, visibleSources: LEAD_CONVERSION_VISIBLE_SOURCES });
  assert.equal(report.totals.visits, 1250);
  assert.equal(report.totals.leads, 31);
  assert.equal(report.totals.recordCount, 4);
  assert.deepEqual(report.bySource.map((row) => row.label).sort(), ['Яндекс Карты', 'Сайт', 'Директ'].sort());
  assert.deepEqual(report.options.sources.map((option) => option.label).sort(), ['Яндекс Карты', 'Гугл Карты', 'Сайт', 'Директ'].sort());
  assert.ok(report.options.brands.every((option) => !option.label.includes('Скрытый')));
  for (const dimension of ['bySource', 'byBrand', 'byBrandSource']) {
    assert.equal(report[dimension].reduce((sum, row) => sum + row.visits, 0), 1250);
    assert.equal(report[dimension].reduce((sum, row) => sum + row.leads, 0), 31);
    assert.ok(report[dimension].every((row) => !row.label.includes('Скрытый')));
    assert.equal(report.unknownCity[dimension].reduce((sum, row) => sum + row.visits, 0), 80);
    assert.equal(report.unknownCity[dimension].reduce((sum, row) => sum + row.leads, 0), 4);
    assert.ok(report.unknownCity[dimension].every((row) => !row.label.includes('Скрытый')));
  }
  assert.equal(report.cityCoverage.visitsShare, 1250 / 1330 * 100);
  assert.equal(report.cityCoverage.leadsShare, 31 / 35 * 100);
  const original = buildLeadConversionReport(limitedSourceRows, filters);
  assert.equal(original.totals.visits, 11250);
  assert.equal(original.unknownCity.totals.visits, 480);
});

test('visible-source filtering composes with city and selected-source filters without leaking hidden rows', () => {
  const visible = { ...filters, visibleSources: LEAD_CONVERSION_VISIBLE_SOURCES };
  const report = buildLeadConversionReport(limitedSourceRows, visible);
  const maps = report.options.sources.find((option) => option.label === 'Яндекс Карты').value;
  const selected = buildLeadConversionReport(limitedSourceRows, { ...visible, source: maps });
  assert.equal(selected.totals.visits, 1000);
  assert.equal(selected.totals.leads, 19);
  assert.equal(selected.unknownCity.totals.visits, 0);
  const petersburg = buildLeadConversionReport(limitedSourceRows, { ...visible, scope: 'СПБ' });
  assert.equal(petersburg.totals.visits, 50);
  assert.equal(petersburg.totals.leads, 2);
  assert.equal(petersburg.unknownCity.totals.visits, 80);
  const excludedSource = buildLeadConversionReport(limitedSourceRows, { ...visible, source: JSON.stringify('Мессенджеры') });
  assert.equal(excludedSource.totals.visits, 0);
  assert.equal(excludedSource.unknownCity.totals.leads, 0);
});

test('visible brand source children sum to each brand total with conversion weighted by visits', () => {
  const report = buildLeadConversionReport(limitedSourceRows, { ...filters, visibleSources: LEAD_CONVERSION_VISIBLE_SOURCES });
  for (const bucket of [report, report.unknownCity]) for (const brand of bucket.byBrand) {
    const children = bucket.byBrandSource.filter((row) => row.brand === brand.label);
    const visits = children.reduce((sum, row) => sum + row.visits, 0);
    const leads = children.reduce((sum, row) => sum + row.leads, 0);
    assert.equal(visits, brand.visits);
    assert.equal(leads, brand.leads);
    assert.equal(brand.conversionRate, leads / visits * 100);
  }
  const brand = report.byBrand.find((row) => row.label === 'Школа А · МСК');
  assert.equal(brand.visits, 1200);
  assert.equal(brand.leads, 29);
  assert.equal(brand.conversionRate, 29 / 1200 * 100);
  const empty = buildLeadConversionReport(limitedSourceRows, { ...filters, visibleSources: [] });
  assert.equal(empty.totals.visits, 0);
  assert.equal(empty.totals.conversionRate, null);
  assert.equal(empty.unknownCity.totals.visits, 0);
  assert.deepEqual(empty.options, { brands: [], sources: [] });
  assert.equal(empty.cityCoverage.visitsShare, null);
});

test('refresh ranges end at the selected month end or today and future months cannot be imported', () => {
  assert.deepEqual(leadConversionRefreshRange('2026-10', '2026-10-28'), { fromDate: '2026-10-01', toDate: '2026-10-28' });
  assert.deepEqual(leadConversionRefreshRange('2026-09', '2026-10-28'), { fromDate: '2026-09-01', toDate: '2026-09-30' });
  assert.deepEqual(leadConversionRefreshRange('2024-02', '2026-10-28'), { fromDate: '2024-02-01', toDate: '2024-02-29' });
  assert.equal(leadConversionRefreshRange('2026-11', '2026-10-28'), null);
  assert.equal(leadConversionRefreshRange('2026-13', '2026-10-28'), null);
});

const coverage = (monthKey, fromDay, toDay, updatedAt) => {
  const [year, month] = monthKey.split('-').map(Number);
  return { monthKey, updatedAt: updatedAt ?? new Date(Date.UTC(year, month, 1, 6)).toISOString(), ranges: [{ fromDate: `${monthKey}-${String(fromDay).padStart(2, '0')}`, toDate: `${monthKey}-${String(toDay).padStart(2, '0')}` }] };
};
const annualFilters = { ...filters, visibleSources: LEAD_CONVERSION_VISIBLE_SOURCES };

test('annual summaries use confirmed completed days, weighted conversion and actual zero separately from missing months', () => {
  const rows = [
    record('small', 100, 10, { date: '2025-01-01' }),
    record('large', 900, 9, { date: '2025-01-02' }),
    record('missing', 700, 70, { date: '2025-03-01' }),
    record('today', 500, 100, { date: '2026-10-15' }),
    record('past', 50, 0, { date: '2026-10-14' }),
  ];
  const report = buildLeadConversionAnnual(rows, [coverage('2025-01', 1, 31), coverage('2025-02', 1, 28), coverage('2026-10', 14, 16)], annualFilters, '2026-10-15');
  const previous = report.rows.find(row => row.year === 2025);
  assert.equal(previous.visits, 1000);
  assert.equal(previous.leads, 19);
  assert.equal(previous.conversionRate, 1.9);
  assert.equal(previous.completedMonths, 2);
  assert.equal(previous.coveredDays, 59);
  assert.equal(previous.expectedDays, 365);
  assert.equal(previous.months.length, 12);
  assert.equal(previous.months[1].visits, 0);
  assert.equal(previous.months[1].leads, 0);
  assert.equal(previous.months[1].conversionRate, null);
  assert.equal(previous.months[2].visits, null);
  assert.equal(previous.months[2].leads, null);
  assert.equal(previous.coverageUnknown, true);
  const current = report.rows.find(row => row.year === 2026);
  assert.equal(current.visits, 50);
  assert.equal(current.leads, 0);
  assert.equal(current.conversionRate, 0);
  assert.equal(current.coveredDays, 1);
  assert.equal(current.expectedDays, 287);
  assert.deepEqual(current.dates, ['2026-10-14']);
  assert.equal(current.months[9].expectedDays, 14);
  assert.equal(current.months[9].isComplete, false);
  assert.equal(current.months[10].visits, null);
  assert.equal(current.months[10].expectedDays, 0);
});

test('annual history applies city, brand and visible-source filters and offers historical brands without city merging', () => {
  const input = [
    record('m1', 100, 5, { date: '2025-10-01', brand: 'АвтоДрайв_МСК' }),
    record('p1', 200, 8, { date: '2025-10-01', brand: 'АвтоДрайв_СПб', city: 'СПБ' }),
    record('m2', 300, 9, { date: '2026-10-01', brand: 'АвтоДрайв_МСК', source: 'ya' }),
    record('hidden', 10000, 700, { date: '2026-10-01', brand: 'Скрытый', source: 'Telegram' }),
    record('unknown', 9000, 900, { date: '2026-10-01', city: 'Не определён' }),
  ];
  const months = [coverage('2025-10', 1, 31), coverage('2026-10', 1, 31)];
  const report = buildLeadConversionAnnual(input, months, annualFilters, '2026-11-02');
  assert.equal(report.rows.find(row => row.year === 2025).visits, 300);
  assert.equal(report.rows.find(row => row.year === 2026).visits, 300);
  assert.ok(report.options.brands.some(option => option.label === 'АвтоДрайв · СПБ'));
  assert.ok(report.options.brands.every(option => !option.label.includes('Скрытый')));
  const source = JSON.stringify('Сайт');
  const brand = JSON.stringify('АвтоДрайв · СПБ');
  const selected = buildLeadConversionAnnual(input, months, { ...annualFilters, scope: 'СПБ', source, brand }, '2026-11-02');
  assert.equal(selected.rows.find(row => row.year === 2025).visits, 200);
  assert.equal(selected.rows.find(row => row.year === 2026).visits, 0);
  assert.equal(selected.options.brands.some(option => option.label.endsWith('· МСК')), false);
});

test('annual coverage unions overlaps, ignores invalid/cross-month ranges and respects leap years', () => {
  const months = [coverage('2024-02', 1, 20), coverage('2024-02', 15, 29), coverage('2024-02', 30, 31), { monthKey: '2024-02', updatedAt: '', ranges: [{ fromDate: '2024-01-31', toDate: '2024-02-02' }] }];
  const report = buildLeadConversionAnnual([], months, annualFilters, '2026-01-01');
  assert.equal(report.rows[0].year, 2024);
  assert.equal(report.rows[0].coveredDays, 29);
  assert.equal(report.rows[0].expectedDays, 366);
  assert.equal(report.rows[0].completedMonths, 1);
  assert.equal(report.rows[0].months[1].visits, 0);
  assert.equal(report.rows[0].coverageUnknown, false);
  const unknown = buildLeadConversionAnnual([record('unconfirmed', 100, 3)], [], annualFilters, '2026-11-01');
  assert.equal(unknown.rows[0].visits, null);
  assert.equal(unknown.coverageUnknown, true);
});

test('previous-month diagnostics compare identical confirmed day numbers, excluding today and missing ranges', () => {
  const input = [
    record('p1', 100, 10, { date: '2026-09-01' }), record('p2', 900, 9, { date: '2026-09-02' }),
    record('c1', 100, 1, { date: '2026-10-01' }), record('c2', 900, 4, { date: '2026-10-02' }),
    record('unmatched-current', 500, 100, { date: '2026-10-03' }),
    record('unmatched-previous', 500, 100, { date: '2026-09-04' }),
    record('today', 500, 200, { date: '2026-10-05' }),
  ];
  const report = buildLeadConversionDiagnostics(input, [coverage('2026-09', 1, 2), coverage('2026-09', 4, 5), coverage('2026-10', 1, 3), coverage('2026-10', 5, 5)], annualFilters, '2026-10-05');
  assert.deepEqual(report.previous.currentDates, ['2026-10-01', '2026-10-02']);
  assert.deepEqual(report.previous.previousDates, ['2026-09-01', '2026-09-02']);
  assert.equal(report.previous.dayCount, 2);
  assert.equal(report.previous.fromMonth, '2026-09');
  assert.equal(report.previous.toMonth, '2026-10');
  const row = report.previous.rows[0];
  assert.equal(row.currentVisits, 1000);
  assert.equal(row.currentLeads, 5);
  assert.equal(row.currentRate, 0.5);
  assert.equal(row.baselineVisits, 1000);
  assert.equal(row.baselineLeads, 19);
  assert.equal(row.baselineRate, 1.9);
  assert.ok(Math.abs(row.deltaPp + 1.4) < 1e-10);
  assert.equal(row.hypotheticalLeadGap, 14);
  assert.equal(row.status, 'decline');
});

test('previous-month diagnostics distinguish aggregate anomalies from offset attribution inside a valid summed base', () => {
  const input = [
    record('new', 300, 3, { date: '2026-10-01', brand: 'Новый' }),
    record('low-cur', 99, 1, { date: '2026-10-01', brand: 'Мало' }),
    record('low-old', 200, 20, { date: '2026-09-01', brand: 'Мало' }),
    record('anom-cur', 100, 150, { date: '2026-10-01', brand: 'Аномалия' }),
    record('anom-old', 1000, 20, { date: '2026-09-01', brand: 'Аномалия' }),
    record('offset-cur', 10, 20, { date: '2026-10-01', brand: 'Смещённая атрибуция' }),
    record('offset-cur2', 1000, 0, { date: '2026-10-01', brand: 'Смещённая атрибуция' }),
    record('offset-old', 1000, 100, { date: '2026-09-01', brand: 'Смещённая атрибуция' }),
  ];
  const rows = buildLeadConversionDiagnostics(input, [coverage('2026-09', 1, 1), coverage('2026-10', 1, 1)], annualFilters, '2026-10-02').previous.rows;
  assert.equal(rows.find(row => row.brand.startsWith('Новый')).status, 'no-baseline');
  assert.equal(rows.find(row => row.brand.startsWith('Мало')).status, 'insufficient');
  assert.equal(rows.find(row => row.brand.startsWith('Аномалия')).status, 'anomaly');
  assert.ok(rows.filter(row => !row.brand.startsWith('Смещённая атрибуция')).every(row => row.hypotheticalLeadGap === null && row.deltaPp === null));
  const offset = rows.find(row => row.brand.startsWith('Смещённая атрибуция'));
  assert.equal(offset.currentVisits, 1010);
  assert.equal(offset.currentLeads, 20);
  assert.equal(offset.status, 'decline');
  assert.equal(offset.hypotheticalLeadGap, 81);
});

test('same-source peers exclude the selected brand from the baseline but do not inherit its filter', () => {
  const input = [
    record('own', 1000, 10, { date: '2026-10-01', brand: 'А' }),
    record('peer-small', 100, 10, { date: '2026-10-01', brand: 'Б' }),
    record('peer-large', 900, 18, { date: '2026-10-01', brand: 'В' }),
    record('other-source', 10000, 5000, { date: '2026-10-01', brand: 'Г', source: 'ya' }),
    record('other-city', 10000, 3000, { date: '2026-10-01', brand: 'Д', city: 'СПБ' }),
    record('unknown-city', 10000, 9000, { date: '2026-10-01', brand: 'Е', city: 'Не определён' }),
    record('hidden-source', 10000, 8000, { date: '2026-10-01', brand: 'Ж', source: 'Telegram' }),
    record('unconfirmed', 10000, 9000, { date: '2026-10-02', brand: 'З' }),
  ];
  const report = buildLeadConversionDiagnostics(input, [coverage('2026-10', 1, 1)], { ...annualFilters, brand: JSON.stringify('А · МСК') }, '2026-10-03');
  assert.equal(report.peers.rows.length, 1);
  assert.equal(report.peers.minVisits, 100);
  const row = report.peers.rows[0];
  assert.equal(row.city, 'МСК');
  assert.equal(row.source, 'Сайт');
  assert.equal(row.currentRate, 1);
  assert.equal(row.baselineVisits, 1000);
  assert.equal(row.baselineLeads, 28);
  assert.ok(Math.abs(row.baselineRate - 2.8) < 1e-10);
  assert.equal(row.baselineBrandCount, 2);
  assert.ok(Math.abs(row.hypotheticalLeadGap - 18) < 1e-10);
  assert.equal(row.status, 'decline');
  assert.equal(report.previous.rows.length, 0);
});

test('peer diagnostics keep shared brand names split by city and rank declines by hypothetical gap', () => {
  const input = [
    record('m-own', 1000, 0, { date: '2026-10-01', brand: 'АвтоДрайв_МСК' }),
    record('m-peer', 1000, 100, { date: '2026-10-01', brand: 'Московский' }),
    record('p-own', 100, 0, { date: '2026-10-01', brand: 'АвтоДрайв_СПб', city: 'СПБ' }),
    record('p-peer', 100, 5, { date: '2026-10-01', brand: 'Питерский', city: 'СПБ' }),
  ];
  const rows = buildLeadConversionDiagnostics(input, [coverage('2026-10', 1, 1)], annualFilters, '2026-10-02').peers.rows;
  assert.equal(rows[0].brand, 'АвтоДрайв · МСК');
  assert.equal(rows[0].hypotheticalLeadGap, 100);
  assert.equal(rows[1].brand, 'АвтоДрайв · СПБ');
  assert.equal(rows[1].hypotheticalLeadGap, 5);
  assert.equal(rows.filter(row => row.status === 'decline').length, 2);
});

test('diagnostics accept confirmed zero leads and zero conversion as an actual decline, but not zero visits', () => {
  const input = [
    record('zero', 100, 0, { date: '2026-10-01', brand: 'Ноль лидов' }),
    record('previous', 100, 5, { date: '2026-09-01', brand: 'Ноль лидов' }),
    record('no-visits', 0, 0, { date: '2026-10-01', brand: 'Ноль визитов' }),
    record('old-visits', 100, 5, { date: '2026-09-01', brand: 'Ноль визитов' }),
  ];
  const rows = buildLeadConversionDiagnostics(input, [coverage('2026-09', 1, 1), coverage('2026-10', 1, 1)], annualFilters, '2026-10-02').previous.rows;
  assert.equal(rows.find(row => row.brand.startsWith('Ноль лидов')).status, 'decline');
  assert.equal(rows.find(row => row.brand.startsWith('Ноль лидов')).currentRate, 0);
  assert.equal(rows.find(row => row.brand.startsWith('Ноль визитов')).status, 'insufficient');
  assert.equal(rows.find(row => row.brand.startsWith('Ноль визитов')).hypotheticalLeadGap, null);
});

test('month pairing crosses years and never matches impossible dates in a shorter previous month', () => {
  const january = buildLeadConversionDiagnostics([], [coverage('2025-12', 1, 31), coverage('2026-01', 1, 31)], { ...annualFilters, monthKey: '2026-01' }, '2026-02-01');
  assert.equal(january.previous.fromMonth, '2025-12');
  assert.equal(january.previous.dayCount, 31);
  const march = buildLeadConversionDiagnostics([], [coverage('2024-02', 1, 29), coverage('2024-03', 1, 31)], { ...annualFilters, monthKey: '2024-03' }, '2026-01-01');
  assert.equal(march.previous.dayCount, 29);
  assert.equal(march.previous.currentDates.at(-1), '2024-03-29');
  const future = buildLeadConversionDiagnostics([], [coverage('2026-10', 1, 31)], { ...annualFilters, monthKey: '2026-10' }, '2026-09-30');
  assert.equal(future.previous.dayCount, 0);
  assert.equal(future.peers.dayCount, 0);
});

test('a stale partial import day does not become complete tomorrow without another refresh', () => {
  const records = [
    record('eight', 100, 4, { date: '2026-12-08' }),
    record('nine', 100, 20, { date: '2026-12-09' }),
    record('ten', 100, 30, { date: '2026-12-10' }),
  ];
  const filters = { ...annualFilters, monthKey: '2026-12' };
  const staleCoverage = [coverage('2026-12', 1, 9, '2026-12-09T09:00:00Z')];
  const stale = buildLeadConversionAnnual(records, staleCoverage, filters, '2026-12-10');
  assert.equal(stale.rows[0].visits, 100);
  assert.equal(stale.rows[0].coveredDays, 8);
  assert.equal(stale.rows[0].coverageUnknown, true);
  assert.equal(buildLeadConversionDiagnostics(records, staleCoverage, filters, '2026-12-10').peers.currentDates.at(-1), '2026-12-08');
  const refreshedCoverage = [coverage('2026-12', 1, 10, '2026-12-10T09:00:00Z')];
  const refreshed = buildLeadConversionAnnual(records, refreshedCoverage, filters, '2026-12-11');
  assert.equal(refreshed.rows[0].visits, 200);
  assert.equal(refreshed.rows[0].leads, 24);
  assert.equal(refreshed.rows[0].coveredDays, 9);
  assert.equal(buildLeadConversionDiagnostics(records, refreshedCoverage, filters, '2026-12-11').peers.currentDates.at(-1), '2026-12-09');
});

test('import completion cutoff follows the Moscow calendar date across UTC midnight boundaries', () => {
  const records = [record('eight', 100, 4, { date: '2026-12-08' }), record('nine', 100, 20, { date: '2026-12-09' })];
  const beforeMoscowMidnight = buildLeadConversionAnnual(records, [coverage('2026-12', 1, 9, '2026-12-09T20:59:59Z')], annualFilters, '2026-12-11');
  assert.equal(beforeMoscowMidnight.rows[0].coveredDays, 8);
  assert.equal(beforeMoscowMidnight.rows[0].leads, 4);
  const afterMoscowMidnight = buildLeadConversionAnnual(records, [coverage('2026-12', 1, 9, '2026-12-09T21:00:00Z')], annualFilters, '2026-12-11');
  assert.equal(afterMoscowMidnight.rows[0].coveredDays, 9);
  assert.equal(afterMoscowMidnight.rows[0].leads, 24);
  const earlyMoscowDay = buildLeadConversionAnnual(records, [coverage('2026-12', 1, 9, '2026-12-08T22:30:00Z')], annualFilters, '2026-12-11');
  assert.equal(earlyMoscowDay.rows[0].coveredDays, 8);
});

test('missing or invalid import timestamps cannot confirm complete days or turn records into zero history', () => {
  const records = [record('unconfirmed', 100, 4, { date: '2026-12-08' })];
  for (const updatedAt of ['', 'not-a-date', '2026-12-45T09:00:00Z']) {
    const months = [coverage('2026-12', 1, 8, updatedAt)];
    const annual = buildLeadConversionAnnual(records, months, annualFilters, '2026-12-11');
    assert.equal(annual.rows[0].visits, null);
    assert.equal(annual.rows[0].coveredDays, 0);
    assert.equal(annual.coverageUnknown, true);
    assert.equal(buildLeadConversionDiagnostics(records, months, { ...annualFilters, monthKey: '2026-12' }, '2026-12-11').peers.dayCount, 0);
  }
});

test('history preparation is reused across view models and filters without mutating frozen snapshots', () => {
  let brandReads = 0;
  const sourceRow = Object.freeze({ date: '2026-10-01', city: 'МСК', get brand() { brandReads++; return 'Архивный'; }, source: 'SEO', visits: 1000, leads: 10 });
  const records = Object.freeze([sourceRow]);
  const months = [coverage('2026-10', 1, 31)];
  const first = buildLeadConversionAnnual(records, months, annualFilters, '2026-11-02');
  assert.equal(first.rows[0].visits, 1000);
  const initialReads = brandReads;
  assert.ok(initialReads > 0);
  assert.equal(buildLeadConversionAnnual(records, months, { ...annualFilters, scope: 'СПБ' }, '2026-11-02').rows[0].visits, 0);
  const diagnostics = buildLeadConversionDiagnostics(records, months, annualFilters, '2026-11-02');
  assert.equal(diagnostics.peers.rows[0].currentLeads, 10);
  const monthly = buildLeadConversionMonthly(records, months, annualFilters, '2026-11-02', { year: 2026, dimension: 'brand', metric: 'leads' });
  assert.equal(monthly.rows[0].cells.find(cell => cell.monthKey === '2026-10').value, 10);
  assert.equal(brandReads, initialReads);
  assert.equal(Object.prototype.hasOwnProperty.call(sourceRow, 'id'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(sourceRow, 'domain'), false);
  const replacement = Object.freeze([{ ...sourceRow, visits: 2000, leads: 50 }]);
  assert.equal(buildLeadConversionAnnual(replacement, months, annualFilters, '2026-11-02').rows[0].leads, 50);
});

test('peer comparisons use aggregate conversion even when individual attribution rows have leads without visits', () => {
  const records = [
    { date: '2026-10-01', city: 'МСК', brand: 'А', source: 'SEO', visits: 1000, leads: 0 },
    { date: '2026-10-01', city: 'МСК', brand: 'Б', source: 'SEO', visits: 1000, leads: 10 },
    { date: '2026-10-01', city: 'МСК', brand: 'Б', source: 'SEO', visits: 0, leads: 1 },
  ];
  const row = buildLeadConversionDiagnostics(records, [coverage('2026-10', 1, 31)], { ...annualFilters, brand: JSON.stringify('А · МСК') }, '2026-11-02').peers.rows[0];
  assert.equal(row.baselineVisits, 1000);
  assert.equal(row.baselineLeads, 11);
  assert.equal(row.status, 'decline');
  assert.equal(row.hypotheticalLeadGap, 11);
});

const monthlyOptions = { year: 2026, dimension: 'source', metric: 'conversionRate' };

test('monthly source summaries begin in April 2026, retain a missing May and never compare June to April', () => {
  const records = [
    record('march', 1000, 100, { date: '2026-03-01' }),
    record('april-small', 100, 10, { date: '2026-04-01' }),
    record('april-large', 900, 9, { date: '2026-04-02' }),
    record('june', 1000, 5, { date: '2026-06-01' }),
  ];
  const months = [coverage('2026-03', 1, 31), coverage('2026-04', 1, 30), coverage('2026-06', 1, 30)];
  const report = buildLeadConversionMonthly(records, months, annualFilters, '2026-12-10', monthlyOptions);
  assert.deepEqual(report.months.map(month => month.monthKey), ['2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12']);
  assert.equal(report.rows.length, 1);
  assert.equal(report.rows[0].key, JSON.stringify('Сайт'));
  const [april, may, june] = report.rows[0].cells;
  assert.equal(april.visits, 1000);
  assert.equal(april.leads, 19);
  assert.equal(april.value, 1.9);
  assert.equal(april.comparison, null);
  assert.equal(may.visits, null);
  assert.equal(may.value, null);
  assert.equal(may.comparison, null);
  assert.equal(june.value, 0.5);
  assert.equal(june.comparison, null);
  assert.equal(report.months[0].isComplete, true);
  assert.equal(report.months[1].coveredDays, 0);
});

test('monthly absolute values include all confirmed days while comparisons use matching day numbers in partial months', () => {
  const records = [
    record('oct1', 100, 10, { date: '2026-10-01' }), record('oct8', 900, 9, { date: '2026-10-08' }), record('oct20', 1000, 1, { date: '2026-10-20' }),
    record('nov1', 100, 5, { date: '2026-11-01' }), record('nov8', 900, 0, { date: '2026-11-08' }), record('nov15', 1000, 10, { date: '2026-11-15' }),
    record('dec1', 100, 2, { date: '2026-12-01' }), record('dec8', 900, 8, { date: '2026-12-08' }), record('dec9-partial', 10000, 500, { date: '2026-12-09' }),
  ];
  const months = [coverage('2026-10', 1, 27), coverage('2026-11', 1, 15), coverage('2026-12', 1, 9, '2026-12-09T09:00:00Z')];
  const report = buildLeadConversionMonthly(records, months, annualFilters, '2026-12-10', monthlyOptions);
  const cell = month => report.rows[0].cells.find(cell => cell.monthKey === month);
  assert.equal(cell('2026-10').visits, 2000);
  assert.equal(cell('2026-10').value, 1);
  const november = cell('2026-11');
  assert.equal(november.value, 0.75);
  assert.equal(november.comparison.dayCount, 15);
  assert.equal(november.comparison.currentValue, 0.75);
  assert.equal(november.comparison.previousValue, 1.9);
  assert.ok(Math.abs(november.comparison.delta + 1.15) < 1e-10);
  assert.equal(november.comparison.previousDates.at(-1), '2026-10-15');
  const december = cell('2026-12');
  assert.equal(december.visits, 1000);
  assert.equal(december.leads, 10);
  assert.equal(december.value, 1);
  assert.equal(december.comparison.dayCount, 8);
  assert.equal(december.comparison.previousValue, 0.5);
  assert.equal(december.comparison.delta, 0.5);
  assert.equal(december.comparison.relativeChange, 100);
  assert.equal(december.comparison.currentDates.at(-1), '2026-12-08');
  assert.equal(december.comparison.previousDates.at(-1), '2026-11-08');
  assert.deepEqual(report.months.slice(-3).map(month => month.coveredDays), [27, 15, 8]);
  assert.ok(report.months.slice(-3).every(month => !month.isComplete));
});

test('monthly brand and source views share scope, brand, source and visibility filters and exclude unknown cities', () => {
  const records = [
    record('moscow', 100, 10, { date: '2026-04-01', brand: 'АвтоДрайв_МСК' }),
    record('petersburg', 200, 5, { date: '2026-04-01', brand: 'АвтоДрайв_СПб', city: 'СПБ' }),
    record('maps', 300, 20, { date: '2026-04-01', brand: 'АвтоДрайв_МСК', source: 'ya' }),
    record('other', 400, 10, { date: '2026-04-01', brand: 'Другой' }),
    record('hidden', 10000, 500, { date: '2026-04-01', brand: 'Скрытый', source: 'Telegram' }),
    record('unknown', 5000, 50, { date: '2026-04-01', brand: 'Без города', city: 'Не определён' }),
  ];
  const months = [coverage('2026-04', 1, 30)];
  const source = buildLeadConversionMonthly(records, months, annualFilters, '2026-12-10', monthlyOptions);
  assert.deepEqual(source.rows.map(row => row.label).sort(), ['Сайт', 'Яндекс Карты'].sort());
  assert.equal(source.rows.find(row => row.label === 'Сайт').cells[0].visits, 700);
  const brands = buildLeadConversionMonthly(records, months, annualFilters, '2026-12-10', { ...monthlyOptions, dimension: 'brand' });
  assert.ok(brands.rows.some(row => row.key === JSON.stringify('АвтоДрайв · СПБ')));
  assert.ok(brands.rows.every(row => !/Скрытый|Без города/.test(row.label)));
  const selected = buildLeadConversionMonthly(records, months, { ...annualFilters, brand: JSON.stringify('АвтоДрайв · МСК'), source: JSON.stringify('Сайт') }, '2026-12-10', { ...monthlyOptions, dimension: 'brand' });
  assert.equal(selected.rows.length, 1);
  assert.equal(selected.rows[0].cells[0].visits, 100);
  const city = buildLeadConversionMonthly(records, months, { ...annualFilters, scope: 'СПБ' }, '2026-12-10', { ...monthlyOptions, dimension: 'brand' });
  assert.equal(city.rows.length, 1);
  assert.equal(city.rows[0].label, 'АвтоДрайв · СПБ');
  assert.equal(city.rows[0].cells[0].leads, 5);
});

test('monthly metric changes use their own units and retain zero counts without infinite relative changes', () => {
  const records = [
    record('april', 100, 10, { date: '2026-04-01' }), record('may', 200, 10, { date: '2026-05-01' }),
    record('zero-apr', 0, 0, { date: '2026-04-01', source: 'ya' }), record('zero-may', 100, 0, { date: '2026-05-01', source: 'ya' }),
  ];
  const months = [coverage('2026-04', 1, 30), coverage('2026-05', 1, 31)];
  const conversion = buildLeadConversionMonthly(records, months, annualFilters, '2026-12-10', monthlyOptions);
  const site = conversion.rows.find(row => row.label === 'Сайт');
  assert.equal(site.cells[1].comparison.delta, -5);
  assert.equal(site.cells[1].comparison.relativeChange, -50);
  const maps = conversion.rows.find(row => row.label === 'Яндекс Карты');
  assert.equal(maps.cells[0].visits, 0);
  assert.equal(maps.cells[0].leads, 0);
  assert.equal(maps.cells[0].value, null);
  assert.equal(maps.cells[1].value, 0);
  assert.equal(maps.cells[1].comparison.delta, null);
  const visits = buildLeadConversionMonthly(records, months, annualFilters, '2026-12-10', { ...monthlyOptions, metric: 'visits' });
  assert.equal(visits.rows.find(row => row.label === 'Сайт').cells[1].value, 200);
  assert.equal(visits.rows.find(row => row.label === 'Сайт').cells[1].comparison.delta, 100);
  assert.equal(visits.rows.find(row => row.label === 'Сайт').cells[1].comparison.relativeChange, 100);
  assert.equal(visits.rows.find(row => row.label === 'Яндекс Карты').cells[1].comparison.relativeChange, null);
  const leads = buildLeadConversionMonthly(records, months, annualFilters, '2026-12-10', { ...monthlyOptions, metric: 'leads' });
  assert.equal(leads.rows.find(row => row.label === 'Сайт').cells[1].value, 10);
  assert.equal(leads.rows.find(row => row.label === 'Сайт').cells[1].comparison.delta, 0);
  assert.equal(leads.rows.find(row => row.label === 'Сайт').cells[1].comparison.relativeChange, 0);
});

test('January monthly comparison can use the previous December without showing it as a column', () => {
  const records = [record('dec', 100, 10, { date: '2026-12-01' }), record('jan', 100, 5, { date: '2027-01-01' })];
  const months = [coverage('2026-12', 1, 31), coverage('2027-01', 1, 15, '2027-01-16T09:00:00Z')];
  const report = buildLeadConversionMonthly(records, months, annualFilters, '2027-01-16', { ...monthlyOptions, year: 2027 });
  assert.equal(report.months.length, 12);
  assert.equal(report.months[0].monthKey, '2027-01');
  assert.equal(report.rows[0].cells[0].comparison.previousMonthKey, '2026-12');
  assert.equal(report.rows[0].cells[0].comparison.dayCount, 15);
  assert.equal(report.rows[0].cells[0].comparison.delta, -5);
  assert.equal(report.rows[0].cells[1].value, null);
  const old = buildLeadConversionMonthly(records, months, annualFilters, '2027-01-16', { ...monthlyOptions, year: 2025 });
  assert.deepEqual(old.months, []);
  assert.deepEqual(old.rows, []);
});

test('confirmed January retains vanished December brands and sources as zero counts with negative matched changes', () => {
  const records = [
    record('lost-brand', 100, 10, { date: '2026-12-01', brand: 'Исчезнувший бренд' }),
    record('stable-old', 100, 5, { date: '2026-12-01', brand: 'Работающий бренд' }),
    record('stable-current', 200, 15, { date: '2027-01-01', brand: 'Работающий бренд' }),
    record('lost-source', 300, 30, { date: '2026-12-01', brand: 'Карты', source: 'ya' }),
    record('arbitrary-old', 500, 50, { date: '2026-11-01', brand: 'Давняя история', source: 'direct8' }),
  ];
  const months = [coverage('2026-11', 1, 30), coverage('2026-12', 1, 31), coverage('2027-01', 1, 8, '2027-01-09T09:00:00Z')];
  const brands = buildLeadConversionMonthly(records, months, annualFilters, '2027-01-09', { year: 2027, dimension: 'brand', metric: 'visits' });
  const vanished = brands.rows.find(row => row.label === 'Исчезнувший бренд · МСК');
  assert.ok(vanished);
  assert.equal(vanished.cells[0].value, 0);
  assert.equal(vanished.cells[0].visits, 0);
  assert.equal(vanished.cells[0].leads, 0);
  assert.equal(vanished.cells[0].conversionRate, null);
  assert.equal(vanished.cells[0].comparison.delta, -100);
  assert.equal(vanished.cells[0].comparison.relativeChange, -100);
  assert.equal(vanished.cells[0].comparison.dayCount, 8);
  assert.ok(brands.rows.every(row => !row.label.startsWith('Давняя история')));
  const sources = buildLeadConversionMonthly(records, months, annualFilters, '2027-01-09', { year: 2027, dimension: 'source', metric: 'leads' });
  const vanishedSource = sources.rows.find(row => row.label === 'Яндекс Карты');
  assert.equal(vanishedSource.cells[0].value, 0);
  assert.equal(vanishedSource.cells[0].comparison.delta, -30);
  assert.equal(sources.rows.find(row => row.label === 'Сайт').cells[0].value, 15);
  const unconfirmedJanuary = buildLeadConversionMonthly(records.filter(row => row.date < '2027-01-01'), months.slice(0, 2), annualFilters, '2027-01-09', { year: 2027, dimension: 'brand', metric: 'visits' });
  assert.deepEqual(unconfirmedJanuary.rows, []);
  const beforeApril = buildLeadConversionMonthly([record('march-only', 100, 10, { date: '2026-03-01' })], [coverage('2026-03', 1, 31), coverage('2026-04', 1, 30)], annualFilters, '2026-05-01', { year: 2026, dimension: 'brand', metric: 'visits' });
  assert.deepEqual(beforeApril.rows, []);
});
