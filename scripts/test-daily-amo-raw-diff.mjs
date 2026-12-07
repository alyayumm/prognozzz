import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';

const main = readFileSync(new URL('../apps-script/AppsScript.gs', import.meta.url), 'utf8');
const traffic = readFileSync(new URL('../apps-script/AmoTrafficSales.gs', import.meta.url), 'utf8');
const diff = readFileSync(new URL('../apps-script/AmoDailyRawDiff.gs', import.meta.url), 'utf8');
const headers = runInNewContext(`${main}\nHEADERS.AmoCRM_Raw_Leads;`);
const copy = value => structuredClone(value);
const date = '2026-12-07';
const record = (id, extra = {}) => ({
  ...Object.fromEntries(headers.map(key => [key, ''])), id: `amocrm-lead-${id}`, leadId: String(id),
  createdAt: `${date} 08:00:00`, updatedAt: `${date} 09:00:00`, createdDate: date,
  pipelineId: '4535038', pipelineName: 'МСК АШ', city: 'МСК',
  statusId: '142', statusName: 'Успешно реализовано', stageName: 'Успешно реализовано',
  responsibleUserId: '1', responsibleUserName: 'Менеджер', managerName: 'Менеджер',
  category: 'A+B', isDoubleAB: 'TRUE', closedAt: `${date} 09:00:00`, closedDate: date,
  syncedAt: new Date('2026-12-07T09:00:00Z'), ...extra,
});
function fixture(initial, incoming, failAfter = 0) {
  let raw = copy(initial), daily = [], rawReads = 0;
  const rawWrites = [];
  const api = runInNewContext(`${main}\n${traffic}\n${diff}
    readNewCrmReplacedAmoIds_ = () => new Set();
    ensureAmoCrmRawLeadSheet_ = () => {};
    readMainPsSalesSnapshot_ = () => ({source:'PS'});
    salesFetchAmoDictionaries_ = () => ({});
    salesFetchAmoLeadsForDateRange_ = () => incoming;
    amoCrmLeadRecord_ = value => value;
    readAmoCrmRawLeadObjectsFast_ = () => readRaw();
    readObjects_ = () => daily();
    upsertRowsById_ = (sheet,headers,rows) => persist(sheet,rows);
    rebuildWeeklySummary_ = () => {};
    syncMainPsSales_ = () => ({updated:0,months:[],warnings:[]});
    logAmoCrmSync_ = () => {};
    ({sync:syncAmoCrmLeads_,prepare:prepareDailyAmoRawRefresh_});`, {
    incoming, readRaw: () => { rawReads++; return copy(raw); }, daily: () => daily,
    persist: (sheet, rows) => {
      if (sheet === 'AmoCRM_Raw_Leads') {
        rawWrites.push(rows.map(row => row.leadId));
        for (const [index,row] of rows.entries()) {
          if (failAfter && index === failAfter) { failAfter = 0; throw new Error('partial raw write'); }
          const byId = new Map(raw.map(item => [item.leadId,item]));
          byId.set(row.leadId,copy(row)); raw = [...byId.values()];
        }
      } else {
        const byId = new Map(daily.map(row => [row.id,row]));
        for (const row of rows) byId.set(row.id,copy(row));
        daily = [...byId.values()];
      }
      return {updated: rows.length};
    },
    Session: {getScriptTimeZone: () => 'Europe/Moscow'},
    Utilities: {formatDate: (value, zone, pattern) => {
      const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
        timeZone: zone === 'GMT' ? 'UTC' : zone, year:'numeric', month:'2-digit', day:'2-digit',
        hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23',
      }).formatToParts(value).map(part => [part.type,part.value]));
      const day = `${parts.year}-${parts.month}-${parts.day}`;
      return pattern === 'yyyy-MM-dd HH:mm:ss' ? `${day} ${parts.hour}:${parts.minute}:${parts.second}` : day;
    }},
  });
  return {sync: () => api.sync({fromDate:date,toDate:date}), prepare:api.prepare, rawWrites, raw: () => raw, daily: () => daily, reads: () => rawReads};
}

test('daily retry skips saved rows with only a new syncedAt and keeps complete cohort facts using one cache read', () => {
  const incoming = record(1);
  const saved = record(1, {syncedAt:new Date('2026-12-06T09:00:00Z')});
  const f = fixture([saved],[incoming]);
  f.sync();
  assert.deepEqual(f.rawWrites, []);
  assert.equal(f.reads(), 1);
  assert.equal(f.daily().find(row => row.city === 'МСК' && row.metric === 'Квалы').fact, 1);
  assert.equal(f.daily().find(row => row.city === 'МСК' && row.metric === 'Продажи').trafficSales, 2);
  assert.deepEqual(f.raw()[0].syncedAt,saved.syncedAt);
});

test('scalar comparison normalizes native GMT instants, Moscow date cells and serialized zeros without changing saved stamps', () => {
  const incoming = record(1, {createdAt:'2026-12-01 21:30:00',createdDate:'2026-12-02',price:0,budget:0});
  const saved = {...incoming,createdAt:new Date('2026-12-01T21:30:00Z'),createdDate:new Date('2026-12-01T21:00:00Z'),
    updatedAt:new Date('2026-12-07T09:00:00Z'),closedAt:new Date('2026-12-07T09:00:00Z'),price:'',budget:''};
  for (const key of ['customFieldsJson','rawJson']) delete saved[key];
  assert.equal(fixture([],[]).prepare([incoming],[saved]).recordsToWrite.length,0);
});

test('classification, dictionaries and source changes write even when native updatedAt is identical', () => {
  const saved = record(1);
  const prepare = fixture([],[]).prepare;
  for (const patch of [
    {statusId:'143'},{typeLabel:'Сообщение'},{leadType:'messages'},{responsibleUserId:'10304986'},
    {source:'РЕК/КЭШБЕК'},{pipelineName:'СПБ АШ'},{statusName:'Новое название'},
    {responsibleUserName:'Системный'},{managerName:'Другой'},{stageName:'Другой этап'},
    {category:'B'},{isQualified:'TRUE'},{lossReasonId:'23760226'},{lossReasonName:'Дубль'},
  ]) assert.equal(prepare([{...saved,...patch}],[saved]).recordsToWrite.length,1,JSON.stringify(patch));
});

test('a changed message classification is saved while unchanged fetched deals still contribute to complete daily facts', () => {
  const saved = [record(1),record(2)];
  const f = fixture(saved,[saved[0],record(2,{typeLabel:'Сообщение'})]);
  f.sync();
  assert.deepEqual(f.rawWrites,[['2']]);
  assert.equal(f.reads(),1);
  assert.equal(f.daily().find(row=>row.city==='МСК' && row.metric==='Лиды').fact,2);
  assert.equal(f.daily().find(row=>row.city==='МСК' && row.metric==='Квалы').fact,1);
  assert.equal(f.daily().find(row=>row.city==='МСК' && row.metric==='Продажи').trafficSales,4);
});

test('new records, omitted nonempty payloads, ambiguous rows and uncomparable scalar values never skip writes', () => {
  const incoming = record(1), saved = {...incoming};
  const prepare = fixture([],[]).prepare;
  assert.equal(prepare([incoming],[]).recordsToWrite.length,1);
  for (const key of ['contactIds','customFieldsJson','rawJson']) {
    const incomplete = {...saved}; delete incomplete[key];
    assert.equal(prepare([{...incoming,[key]:'new nonempty value'}],[incomplete]).recordsToWrite.length,1);
  }
  const missingScalar = {...saved}; delete missingScalar.source;
  assert.equal(prepare([incoming],[missingScalar]).recordsToWrite.length,1);
  const missingContacts = {...saved}; delete missingContacts.contactIds;
  assert.equal(prepare([incoming],[missingContacts]).recordsToWrite.length,1);
  for (const unknown of [NaN,Infinity,{},new Date('invalid')]) {
    assert.equal(prepare([{...incoming,name:unknown}],[{...saved,name:unknown}]).recordsToWrite.length,1);
  }
  assert.equal(prepare([incoming],[saved,{...saved}]).recordsToWrite.length,1);
});

test('retry after a partial raw write persists only remaining rows and never publishes partial facts', () => {
  const incoming = [1,2,3,4,5].map(id=>record(id));
  const f = fixture([],incoming,2);
  assert.throws(f.sync,/partial raw write/);
  assert.equal(f.raw().length,2);
  assert.equal(f.daily().length,0);
  f.sync();
  assert.deepEqual(f.rawWrites,[['1','2','3','4','5'],['3','4','5']]);
  assert.equal(f.reads(),2);
  assert.equal(f.raw().length,5);
  assert.equal(f.daily().find(row=>row.city==='МСК' && row.metric==='Квалы').fact,5);
  assert.equal(f.daily().find(row=>row.city==='МСК' && row.metric==='Продажи').trafficSales,10);
});
