import assert from 'node:assert/strict';
import { total } from './total.mjs';

// Integration contract: apply the 10-cent discount, floor at zero, then add the 25-cent fee.
assert.equal(total(100), 115);
assert.equal(total(5), 25);
assert.equal(total(0), 25);
console.log('Synthetic discount-plus-fee acceptance passed');
