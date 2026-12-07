import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {test} from 'node:test';

const files = ['AppsScript.gs','AmoDailyRawDiff.gs','AmoTrafficSales.gs','PsSales.gs'];
const source = files.map(file => readFileSync(new URL('../apps-script/'+file,import.meta.url),'utf8')).join('\n');
const lead = (id,date) => ({leadId:String(id),createdAt:`${date} 08:00:00`,createdDate:date,
  pipelineName:'МСК АШ',city:'МСК',statusId:'142',stageName:'Успешно реализовано',
  responsibleUserId:'1',category:'A+B',closedAt:'2026-12-07 10:00:00'});
function fixture({failWrite=0,failSummaryAt=0}={}) {
  let saved = ['2026-10-31','2026-12-06'].map(date=>({id:`${date}-МСК-Продажи`,date,month:date.slice(0,7),
    city:'МСК',channel:'Город',metric:'Продажи',fact:17,paidSales:17,trafficSales:0,plan:5,forecast:6}));
  const events = [];
  let writes = 0, summaries = 0;
  const api = runInNewContext(`${source}
    ensureAmoCrmRawLeadSheet_=()=>{};
    readNewCrmReplacedAmoIds_=()=>new Set();
    readMainPsSalesSnapshot_=()=>({source:'PS',deals:1,doubleDeals:0,count:1,
      byDay:{'2026-12-07':{'МСК':{count:1}}},coverageByMonth:{'2026-12':{fromDate:'2026-12-01',toDate:'2026-12-07'}},warnings:[]});
    salesFetchAmoDictionaries_=()=>({});
    salesFetchAmoLeadsForDateRange_=()=>[];
    readAmoCrmRawLeadObjectsFast_=()=>cache;
    readObjects_=()=>readSaved();
    upsertRowsById_=(sheet,headers,rows)=>persist(rows);
    rebuildWeeklySummary_=month=>summary(month);
    logAmoCrmSync_=()=>capture('success-log');
    syncAmoCrmLeads_;`, {
    cache:[lead(1,'2026-10-31'),lead(2,'2026-12-06'),lead(3,'2026-12-07')],
    readSaved:()=>saved,capture:event=>events.push(event),
    persist:rows=>{
      events.push(`write:${++writes}`);
      if(writes===failWrite) throw new Error('write failed');
      const byId=new Map(saved.map(row=>[row.id,row]));
      for(const row of rows)byId.set(row.id,structuredClone(row));
      saved=[...byId.values()];return{updated:rows.length};
    },
    summary:month=>{events.push(`summary:${month}`);if(++summaries===failSummaryAt)throw new Error('summary failed');},
    Session:{getScriptTimeZone:()=> 'Europe/Moscow'},
    Utilities:{formatDate:(value,zone,pattern)=>{
      const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:zone==='GMT'?'UTC':zone,
        year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23',
      }).formatToParts(value).map(part=>[part.type,part.value]));
      const day=`${p.year}-${p.month}-${p.day}`;
      return pattern==='yyyy-MM-dd HH:mm:ss'?`${day} ${p.hour}:${p.minute}:${p.second}`:day;
    }},
  });
  return{sync:()=>api({fromDate:'2026-12-07',toDate:'2026-12-07'}),events};
}

test('daily import retains historical traffic summaries and rebuilds the requested month once after all writes',()=>{
  const f=fixture();
  const result=f.sync();
  const summaries=f.events.filter(event=>event.startsWith('summary:'));
  assert.deepEqual(summaries,['summary:2026-10','summary:2026-12','summary:2026-12']);
  const lastWrite=Math.max(...f.events.map((event,index)=>event.startsWith('write:')?index:-1));
  const finalSummary=f.events.lastIndexOf('summary:2026-12');
  assert.ok(lastWrite<finalSummary);
  assert.deepEqual(f.events.slice(-1),['success-log']);
  assert.deepEqual(JSON.parse(JSON.stringify(result.monthsRebuilt)),['2026-12','2026-10']);
});

test('a later PS write failure keeps existing historical-summary order and retry always rebuilds the requested month',()=>{
  const f=fixture({failWrite:3});
  assert.throws(f.sync,/write failed/);
  assert.deepEqual(f.events.filter(event=>event.startsWith('summary:')),['summary:2026-10','summary:2026-12']);
  assert.equal(f.events.includes('success-log'),false);
  f.sync();
  assert.deepEqual(f.events.slice(-2),['summary:2026-12','success-log']);
});

test('a final requested-month summary failure prevents success and retry repairs it even with unchanged traffic',()=>{
  const f=fixture({failSummaryAt:3});
  assert.throws(f.sync,/summary failed/);
  assert.equal(f.events.includes('success-log'),false);
  f.sync();
  assert.deepEqual(f.events.slice(-2),['summary:2026-12','success-log']);
});
