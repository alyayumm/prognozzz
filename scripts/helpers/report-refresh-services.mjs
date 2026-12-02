import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

// Apps Script service doubles; the production refresh guard runs unchanged in each VM.
export function createReportRefreshServices() {
  const properties = new Map();
  const state = { locked: false, lockAttempts: 0, propertyWrites: 0 };
  let serial = 0;
  class Clock extends Date {
    constructor(...args) { super(...(args.length ? args : ['2026-11-30T06:00:00Z'])); }
    static now() { return Date.parse('2026-11-30T06:00:00Z'); }
  }
  return {
    state,
    services: {
      Date: Clock,
      assertRefreshHandlerUnlocked: () => assert.equal(state.locked, false,
        'The refresh guard must release ScriptLock before the write handler runs'),
      PropertiesService: { getScriptProperties: () => ({
        getProperty: key => properties.get(key) ?? null,
        setProperty: (key, value) => { state.propertyWrites++; properties.set(key, String(value)); },
        deleteProperty: key => { state.propertyWrites++; properties.delete(key); },
      }) },
      LockService: { getScriptLock: () => ({
        tryLock: () => {
          state.lockAttempts++;
          if (state.locked) return false;
          state.locked = true;
          return true;
        },
        releaseLock: () => { assert.equal(state.locked, true); state.locked = false; },
      }) },
      Utilities: {
        getUuid: () => `lease-${++serial}`,
        DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' },
        computeDigest: (algorithm, value, charset) => [...createHash(algorithm).update(value, charset).digest()],
        formatDate: (value, zone) => new Intl.DateTimeFormat('en-CA', {
          timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
        }).format(value),
      },
    },
  };
}
