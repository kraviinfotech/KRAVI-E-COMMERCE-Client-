const SHIPROCKET_BASE = 'https://apiv2.shiprocket.in/v1/external';

let cachedToken = null;
let tokenExpiresAt = 0;

function isConfigured() {
  return Boolean(process.env.SHIPROCKET_EMAIL && process.env.SHIPROCKET_PASSWORD);
}

async function authenticate() {
  if (cachedToken && Date.now() < tokenExpiresAt) {
    return cachedToken;
  }

  const res = await fetch(`${SHIPROCKET_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: process.env.SHIPROCKET_EMAIL,
      password: process.env.SHIPROCKET_PASSWORD,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.token) {
    const err = new Error(data.message || 'Shiprocket authentication failed');
    err.status = 502;
    throw err;
  }

  cachedToken = data.token;
  tokenExpiresAt = Date.now() + 8 * 24 * 60 * 60 * 1000;
  return cachedToken;
}

async function createShipment(order) {
  if (!isConfigured()) {
    return {
      mode: 'dev-mock',
      shipmentId: `SR-${Date.now()}`,
      awbCode: `AWB${String(Date.now()).slice(-8)}`,
      status: 'NEW',
    };
  }

  const token = await authenticate();
  const res = await fetch(`${SHIPROCKET_BASE}/orders/create/adhoc`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      order_id: order.orderNumber || String(order._id),
      order_date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      billing_customer_name: order.customerName,
      billing_address: order.address,
      billing_phone: order.customerMobile || '9999999999',
      shipping_is_billing: true,
      order_items: [
        {
          name: order.productName,
          sku: String(order.productId || order.orderNumber),
          units: Number(order.qty || 1),
          selling_price: Number(order.price || 0),
        },
      ],
      payment_method: order.paymentMethod === 'COD' ? 'COD' : 'Prepaid',
      sub_total: Number(order.price || 0) * Number(order.qty || 1),
      length: 10,
      breadth: 10,
      height: 10,
      weight: 0.5,
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.message || 'Shiprocket shipment creation failed');
    err.status = 502;
    throw err;
  }
  return { mode: 'live', ...data };
}

async function trackShipment(awb) {
  if (!awb) {
    const err = new Error('AWB code is required');
    err.status = 400;
    throw err;
  }

  if (!isConfigured()) {
    return {
      mode: 'dev-mock',
      awb,
      currentStatus: 'In Transit',
    };
  }

  const token = await authenticate();
  const res = await fetch(`${SHIPROCKET_BASE}/courier/track/awb/${encodeURIComponent(awb)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.message || 'Shiprocket tracking lookup failed');
    err.status = 502;
    throw err;
  }
  return { mode: 'live', ...data };
}

module.exports = {
  isConfigured,
  createShipment,
  trackShipment,
};
