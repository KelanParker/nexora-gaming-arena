import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getTimeLeft, pad2 } from './countdown.js';

const target = Date.parse('2026-12-19T10:00:00+05:30');

test('target is 10:00 AM in Asia/Colombo', () => {
  assert.equal(new Date(target).toISOString(), '2026-12-19T04:30:00.000Z');
});

test('splits remaining time into units', () => {
  const now = target - ((3 * 86400 + 5 * 3600 + 7 * 60 + 9) * 1000);
  assert.deepEqual(getTimeLeft(target, now), { done: false, days: 3, hours: 5, minutes: 7, seconds: 9 });
});

test('rounds partial seconds up so 00 is only shown at the target', () => {
  assert.deepEqual(getTimeLeft(target, target - 400), { done: false, days: 0, hours: 0, minutes: 0, seconds: 1 });
  assert.equal(getTimeLeft(target, target).done, true);
});

test('never goes negative after the target', () => {
  assert.deepEqual(getTimeLeft(target, target + 90_000), { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 });
});

test('pad2 zero-pads', () => {
  assert.equal(pad2(8), '08');
  assert.equal(pad2(36), '36');
});

test('opening phase follows Sri Lanka time, not the visitor clock zone', async () => {
  const { getOpeningPhase } = await import('./countdown.js');
  const zone = 'Asia/Colombo';
  const at = (iso) => Date.parse(iso);
  assert.equal(getOpeningPhase(target, at('2026-12-15T12:00:00+05:30'), zone), 'upcoming');
  assert.equal(getOpeningPhase(target, at('2026-12-18T23:59:59+05:30'), zone), 'upcoming');
  // Local midnight on the 19th is still the 18th in UTC and in New York.
  assert.equal(getOpeningPhase(target, at('2026-12-19T00:00:00+05:30'), zone), 'opening-day');
  assert.equal(getOpeningPhase(target, at('2026-12-19T09:59:59+05:30'), zone), 'opening-day');
  assert.equal(getOpeningPhase(target, target - 1, zone), 'opening-day');
  assert.equal(getOpeningPhase(target, target, zone), 'open');
  assert.equal(getOpeningPhase(target, at('2027-01-05T08:00:00+05:30'), zone), 'open');
});

test('opening phase agrees with the countdown at the boundary', async () => {
  const { getOpeningPhase } = await import('./countdown.js');
  for (const now of [target - 1000, target - 1, target, target + 1]) {
    assert.equal(getOpeningPhase(target, now, 'Asia/Colombo') === 'open', getTimeLeft(target, now).done);
  }
});
