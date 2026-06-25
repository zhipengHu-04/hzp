import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCartTotals } from '../src/utils/pricing.js';

test('calculateCartTotals includes goods, packing, delivery, and discount', () => {
  const totals = calculateCartTotals({
    items: [
      { price: 18, packingFee: 1, count: 2 },
      { price: 9.5, packingFee: 0.5, count: 1 }
    ],
    deliveryFee: 3,
    discount: 5
  });

  assert.deepEqual(totals, {
    goodsTotal: 45.5,
    packingTotal: 2.5,
    deliveryFee: 3,
    discount: 5,
    payableTotal: 46
  });
});

test('calculateCartTotals never returns a negative payable total', () => {
  const totals = calculateCartTotals({
    items: [{ price: 8, packingFee: 1, count: 1 }],
    deliveryFee: 0,
    discount: 99
  });

  assert.equal(totals.payableTotal, 0);
});
