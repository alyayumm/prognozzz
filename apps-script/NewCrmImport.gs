const NEW_CRM_IMPORT_HEADERS = ['sourceStableId', 'sourceFileSha256', 'fromDate', 'toDate', 'canonicalDate', 'city', 'resolution', 'oldAmoId', 'leads', 'qualifiedOp', 'qualifiedOm', 'trafficSales', 'reconciliationStatus', 'sourceRowIndex'];

/** Confirmed UTF replacements own the original arrival cohort; raw amoCRM and PS remain intact. */
function readNewCrmReplacedAmoIds_() {
  const sheet = getWeeklyReportSpreadsheet_().getSheetByName('CRM_UTF_Import');
  const replaced = new Set();
  if (!sheet) return replaced;
  const fail = () => { throw new Error('Новая CRM: журнал замещений повреждён или не подтверждён; сохранённые факты не изменены.'); };
  if (sheet.getLastRow() < 2 || sheet.getLastColumn() !== NEW_CRM_IMPORT_HEADERS.length) fail();
  const values = sheet.getRange(1, 1, sheet.getLastRow(), NEW_CRM_IMPORT_HEADERS.length).getDisplayValues();
  if (values[0].join('|') !== NEW_CRM_IMPORT_HEADERS.join('|')) fail();
  const dateValid = value => /^\d{4}-\d{2}-\d{2}$/.test(value)
    && Number.isFinite(Date.parse(value + 'T00:00:00Z')) && new Date(value + 'T00:00:00Z').toISOString().slice(0, 10) === value;
  const seen = new Set();
  const resolutions = ['merged', 'extra', 'unresolved', 'excluded_message'];
  let count = 0;
  values.slice(1).forEach((cells) => {
    if (cells.every(value => value === '')) return;
    const row = {};
    NEW_CRM_IMPORT_HEADERS.forEach((key, index) => { row[key] = String(cells[index] === undefined ? '' : cells[index]).trim(); });
    if (!row.sourceStableId || seen.has(row.sourceStableId) || !/^[a-f0-9]{64}$/i.test(row.sourceFileSha256)
      || row.reconciliationStatus !== 'confirmed' || resolutions.indexOf(row.resolution) < 0
      || !dateValid(row.fromDate) || !dateValid(row.toDate) || !dateValid(row.canonicalDate)
      || row.fromDate > row.toDate || row.canonicalDate < row.fromDate || row.canonicalDate > row.toDate
      || ['МСК', 'СПБ'].indexOf(row.city) < 0 || !/^[1-9]\d*$/.test(row.sourceRowIndex) || !Number.isSafeInteger(Number(row.sourceRowIndex))) fail();
    ['leads', 'qualifiedOp', 'qualifiedOm', 'trafficSales'].forEach((key) => {
      if (!/^\d+$/.test(row[key]) || Number(row[key]) > (key === 'trafficSales' ? 2 : 1)) fail();
    });
    if (Number(row.qualifiedOp) && Number(row.qualifiedOm)) fail();
    seen.add(row.sourceStableId); count += 1;
    if (row.resolution !== 'merged') {
      if (row.oldAmoId) fail();
      return;
    }
    if (!/^[1-9]\d*$/.test(row.oldAmoId) || !Number.isSafeInteger(Number(row.oldAmoId)) || replaced.has(row.oldAmoId)) fail();
    replaced.add(row.oldAmoId);
  });
  if (!count) fail();
  return replaced;
}
