/** Daily retries need no timestamp-only writes; full-month staging keeps its own confirmation stamps. */
function prepareDailyAmoRawRefresh_(records, cachedRecords) {
  const byLead = new Map(), duplicates = new Set();
  cachedRecords.forEach((record) => {
    const id = String(record.leadId || '').trim();
    if (byLead.has(id)) duplicates.add(id);
    if (id) byLead.set(id, record);
  });
  const comparable = (value, header) => {
    if (value === undefined || value === null || value === false || value === 0 || value === '') return '';
    if (Object.prototype.toString.call(value) === '[object Date]') {
      if (!Number.isFinite(value.getTime())) return undefined;
      if (['createdAt', 'updatedAt', 'closedAt'].indexOf(header) >= 0) return Utilities.formatDate(value, 'GMT', 'yyyy-MM-dd HH:mm:ss');
      if (['createdDate', 'closedDate'].indexOf(header) >= 0) return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
      return undefined;
    }
    if (typeof value === 'boolean') return value ? 'TRUE' : '';
    if (typeof value !== 'string' && (typeof value !== 'number' || !Number.isFinite(value))) return undefined;
    return String(value);
  };
  // These nonmetric payloads are intentionally discarded by amoCrmLeadRecord_; do not load large JSON just to compare blanks.
  const omittedPayloads = ['customFieldsJson', 'rawJson'];
  const recordsToWrite = records.filter((record) => {
    const id = String(record.leadId || '').trim(), saved = byLead.get(id);
    const same = saved && !duplicates.has(id) && HEADERS.AmoCRM_Raw_Leads.every((header) => {
      if (header === 'syncedAt') return true;
      const incoming = comparable(record[header], header);
      if (!Object.prototype.hasOwnProperty.call(saved, header)) return omittedPayloads.indexOf(header) >= 0 && incoming === '';
      const existing = comparable(saved[header], header);
      return incoming !== undefined && existing !== undefined && incoming === existing;
    });
    if (id) byLead.set(id, record);
    return !same;
  });
  return { recordsToWrite: recordsToWrite, cachedRecords: Array.from(byLead.values()) };
}
