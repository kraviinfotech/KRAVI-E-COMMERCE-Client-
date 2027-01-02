const test = require('node:test');
const assert = require('node:assert/strict');
const { razorpay } = require('../../src/integrations');

test('createRazorpayOrder creates order in paise', async () => {
  const result = await razorpay.createRazorpayOrder({ amountInRupees: 499 });
  assert.equal(result.order.amount, 49900);
  assert.equal(result.order.currency, 'INR');
  assert.ok(result.order.id);
});

test('createRazorpayOrder rejects zero or negative amount', async () => {
  await assert.rejects(
    () => razorpay.createRazorpayOrder({ amountInRupees: 0 }),
    (err) => err.status === 400,
  );
});

test('verifyPaymentSignature validates demo order and rejects invalid signature', () => {
  const ok = razorpay.verifyPaymentSignature({
    razorpay_order_id: 'order_demo_123',
    razorpay_payment_id: 'pay_123',
    razorpay_signature: 'sig_123',
  });
  assert.equal(ok, true);

  const bad = razorpay.verifyPaymentSignature({
    razorpay_order_id: 'invalid_order',
    razorpay_payment_id: 'pay_123',
    razorpay_signature: 'sig_123',
  });
  assert.equal(bad, false);
});
