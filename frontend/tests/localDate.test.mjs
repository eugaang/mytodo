import assert from 'node:assert/strict';
import test from 'node:test';
import { addLocalDays, fromLocalDateKey, getNextDays, toLocalDateKey } from '../src/utils/localDate.ts';

test('dates selected in the calendar keep the local day', () => {
  assert.equal(toLocalDateKey(new Date(2026, 11, 15)), '2026-12-15');
  assert.equal(toLocalDateKey(new Date(2027, 0, 1)), '2027-01-01');
  assert.equal(toLocalDateKey(fromLocalDateKey('2026-12-01')), '2026-12-01');
  assert.equal(fromLocalDateKey('2026-12-01').getDay(), 2);
});

test('local today is unchanged shortly after midnight', () => {
  assert.equal(toLocalDateKey(new Date(2026, 11, 15, 0, 30)), '2026-12-15');
});

test('date navigation and move destinations handle year, leap-day, and DST boundaries', () => {
  assert.equal(addLocalDays('2027-01-01', -1), '2026-12-31');
  assert.equal(addLocalDays('2024-02-28', 1), '2024-02-29');
  assert.equal(addLocalDays('2026-03-08', 1), '2026-03-09');
  assert.equal(addLocalDays('2026-11-01', 1), '2026-11-02');
  assert.deepEqual(getNextDays('2026-12-31', 2), [
    { date: '2027-01-01', label: '1/1 (금)' },
    { date: '2027-01-02', label: '1/2 (토)' },
  ]);
});
