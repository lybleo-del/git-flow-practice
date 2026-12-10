const test = require('node:test');
const assert = require('node:assert');
const { add } = require('../src/math');

test('add 1 + 2 = 3', () => {
  assert.strictEqual(add(1, 2), 3);
});
