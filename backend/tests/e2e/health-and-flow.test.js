const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const paymentRoutes = require('../../src/routes/payment.routes');

test('e2e payment order + signature verification flow succeeds in dev mode', async () => {
  const app = express();
  app.use(express.json());
  app.use('/api/v1/payments', paymentRoutes);

  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  try {
    const orderRes = await fetch(`${baseUrl}/api/v1/payments/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 1299 }),
    });
    const orderData = await orderRes.json();
    assert.equal(orderRes.status, 201);

    const verifyRes = await fetch(`${baseUrl}/api/v1/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        razorpay_order_id: orderData.data.order.id,
        razorpay_payment_id: 'pay_test_1',
        razorpay_signature: 'sig_test_1',
      }),
    });
    assert.equal(verifyRes.status, 200);
  } finally {
    server.close();
  }
});
