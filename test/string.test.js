const test = require('node:test');
const assert = require('node:assert');
const { capitalize } = require('../src/string');

test('capitalize hello -> Hello', () => {
  assert.strictEqual(capitalize('hello'), 'Hello');
});
