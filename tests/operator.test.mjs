import test from 'node:test';
import assert from 'node:assert/strict';
import { readOperator } from '../src/operator.ts';

test('operator build input fails closed without leaking supplied values', () => {
  assert.equal(readOperator({}), null);
  assert.throws(() => readOperator({}, true), /approved operator/);
  assert.throws(() => readOperator({ HOODZOMBIE_OPERATOR_NAME: 'Synthetic Operator' }), /approved operator/);
  const fixture = { HOODZOMBIE_OPERATOR_NAME: 'Synthetic Operator', HOODZOMBIE_OPERATOR_ADDRESS: 'Example Street 1\n12345 Example City\nGermany', HOODZOMBIE_OPERATOR_EMAIL: 'operator@example.invalid' };
  assert.equal(readOperator(fixture, true).publicEmail, 'operator@example.invalid');
  for (const invalid of ['bad-email', 'injected@example.invalid\r\nSubject: injected', '<script>']) {
    assert.throws(() => readOperator({ ...fixture, HOODZOMBIE_OPERATOR_EMAIL: invalid }, true), error => !error.message.includes(invalid));
  }
});
