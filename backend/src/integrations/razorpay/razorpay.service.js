const crypto = require('crypto');

const RAZORPAY_BASE = 'https://api.razorpay.com/v1';

function isConfigured() {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

async function createRazorpayOrder({ amountInRupees, receipt, notes = {} }) {
  const amount = Math.round(Number(amountInRupees || 0) * 100);
  if (amount <= 0) {
    const err = new Error('Valid payment amount is required');
    err.status = 400;
    throw err;
  }

  if (!isConfigured()) {
    return {
      mode: 'dev-mock',
      keyId: 'rzp_test_demo',
      order: {
        id: `order_demo_${Date.now()}`,
        amount,
        currency: 'INR',
        receipt: receipt || `rcpt_${Date.now()}`,
        status: 'created',
      },
    };
  }

  const auth = Buffer.from(
    `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`,
  ).toString('base64');

  const res = await fetch(`${RAZORPAY_BASE}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${auth}`,
    },
    body: JSON.stringify({
      amount,
      currency: 'INR',
      receipt: receipt || `rcpt_${Date.now()}`,
      notes,
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data?.error?.description || 'Razorpay order creation failed');
    err.status = 502;
    throw err;
  }

  return {
    mode: 'live',
    keyId: process.env.RAZORPAY_KEY_ID,
    order: data,
  };
}

function verifyPaymentSignature({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) {
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return false;
  }
  if (!isConfigured()) {
    return razorpay_order_id.startsWith('order_demo_');
  }
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(razorpay_signature));
}

module.exports = {
  isConfigured,
  createRazorpayOrder,
  verifyPaymentSignature,
};
