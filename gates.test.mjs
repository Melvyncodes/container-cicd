import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate } from './gates.mjs';
for (const [scenario, expected] of Object.entries({
  clean: ['Passed','Passed','Passed','Passed'],
  test: ['Failed','Skipped','Skipped','Skipped'],
  smoke: ['Passed','Passed','Failed','Skipped']
})) {
  test(scenario, () => assert.deepEqual(evaluate(scenario).map(row => row.status), expected));
}
test('reject unknown scenarios', () => assert.throws(() => evaluate('constructor'), RangeError));
