const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const paymentRoutes = require('../../src/routes/payment.routes');
const shippingRoutes = require('../../src/routes/shipping.routes');
const adminRoutes = require('../../src/routes/admin.routes');
const vendorRoutes = require('../../src/routes/vendor.routes');
const storefrontRoutes = require('../../src/routes/storefront.routes');
const { notFoundHandler, errorHandler } = require('../../src/middleware/error.middleware');

function createTestServer() {
  const app = express();
  app.use(express.json());
  app.use('/api/v1/payments', paymentRoutes);
  app.use('/api/v1/shipping', shippingRoutes);
  app.use('/api/v1/admin', adminRoutes);
  app.use('/api/v1/vendors', vendorRoutes);
  app.use('/api/v1/storefront', storefrontRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return new Promise((resolve) => {
    const server = app.listen(0, () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

test('API routes return expected responses and 404 for unknown paths', async () => {
  const { server, baseUrl } = await createTestServer();
  try {
    const payRes = await fetch(`${baseUrl}/api/v1/payments/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 250 }),
    });
    assert.equal(payRes.status, 201);
    const payJson = await payRes.json();
    assert.equal(payJson.success, true);

    const trackRes = await fetch(`${baseUrl}/api/v1/shipping/track/AWB123456`);
    assert.equal(trackRes.status, 200);

    const invalidTicket = await fetch(`${baseUrl}/api/v1/storefront/support-tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: '' }),
    });
    assert.equal(invalidTicket.status, 400);

    const badVendorStatus = await fetch(`${baseUrl}/api/v1/admin/vendors/v1`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Unknown' }),
    });
    assert.equal(badVendorStatus.status, 400);

    const notFound = await fetch(`${baseUrl}/api/v1/does-not-exist`);
    assert.equal(notFound.status, 404);
  } finally {
    server.close();
  }
});
