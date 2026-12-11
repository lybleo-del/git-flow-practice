const test = require('node:test');
const assert = require('node:assert');
const { add, multiply } = require('../src/math');

test('add 1 + 2 = 3', () => {
  assert.strictEqual(add(1, 2), 3);
});

test('multiply 3 * 4 = 12', () => {
  assert.strictEqual(multiply(3, 4), 12);
});

test('multiply -3 * 4 = -12', () => {
  assert.strictEqual(multiply(-3, 4), -12);
});