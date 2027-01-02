const test = require('node:test');
const assert = require('node:assert/strict');
const { razorpay } = require('../../src/integrations');

test('20 concurrent payment order creations complete under 500ms', async () => {
  const start = performance.now();
  await Promise.all(
    Array.from({ length: 20 }, (_, i) =>
      razorpay.createRazorpayOrder({ amountInRupees: 100 + i }),
    ),
  );
  const elapsed = performance.now() - start;
  assert.ok(elapsed < 500, `Expected < 500ms, took ${elapsed.toFixed(1)}ms`);
});
