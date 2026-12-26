import assert from 'node:assert/strict'
import { test } from 'node:test'
import { countdown, daysLeft, daysLeftLabel, isFestive, newYear } from './season.js'

const at = (y, m, d, ...t) => new Date(y, m - 1, d, ...t)

test('the theme runs from 26 December to 6 January, both inclusive', () => {
  assert.equal(isFestive(at(2026, 12, 25, 23, 59)), false)
  assert.equal(isFestive(at(2026, 12, 26)), true)
  assert.equal(isFestive(at(2026, 12, 31, 23, 59)), true)
  assert.equal(isFestive(at(2027, 1, 1)), true)
  assert.equal(isFestive(at(2027, 1, 6, 23, 59)), true)
  assert.equal(isFestive(at(2027, 1, 7)), false)
  assert.equal(isFestive(at(2027, 6, 1)), false)
})

test('the year being welcomed is the same before and after midnight', () => {
  assert.equal(newYear(at(2026, 12, 26)), 2027)
  assert.equal(newYear(at(2026, 12, 31, 23, 59, 59)), 2027)
  assert.equal(newYear(at(2027, 1, 1)), 2027)
  assert.equal(newYear(at(2027, 1, 6)), 2027)
})

test('counts down to midnight, then reports it is done', () => {
  assert.deepEqual(countdown(at(2026, 12, 30, 22, 58, 57)), { done: false, parts: [1, 1, 1, 3] })
  assert.deepEqual(countdown(at(2026, 12, 31, 23, 59, 59)), { done: false, parts: [0, 0, 0, 1] })
  // Part of a second left still counts as one: it never shows zero early.
  assert.deepEqual(countdown(at(2026, 12, 31, 23, 59, 59, 600)), { done: false, parts: [0, 0, 0, 1] })
  assert.equal(countdown(at(2027, 1, 1)).done, true)
  assert.equal(countdown(at(2027, 1, 6)).done, true)
})

test('days left on the offer, counting today', () => {
  assert.equal(daysLeft(at(2026, 12, 26, 9)), 12)
  assert.equal(daysLeft(at(2027, 1, 5, 9)), 2)
  assert.equal(daysLeftLabel(at(2027, 1, 6, 9)), 'Last day today')
})
