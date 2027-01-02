const test = require('node:test');
const assert = require('node:assert/strict');
const integrations = require('../../src/integrations');

test('getIntegrationsStatus returns boolean flags for all 5 integrations', () => {
  const status = integrations.getIntegrationsStatus();
  assert.deepEqual(Object.keys(status).sort(), [
    'cloudinary',
    'email',
    'geoapify',
    'razorpay',
    'shiprocket',
    'sms',
  ]);
  Object.values(status).forEach((val) => assert.equal(typeof val, 'boolean'));
});

test('email and sms integrations fall back to dev-log when unconfigured', async () => {
  const emailRes = await integrations.email.sendOtpEmail('user@example.com', '123456');
  assert.equal(emailRes.to, 'user@example.com');

  const smsRes = await integrations.sms.sendOtpSms('9876543211', '123456');
  assert.equal(smsRes.to, '9876543211');
});

test('shiprocket integration creates and tracks shipment in dev-mock mode', async () => {
  const shipment = await integrations.shiprocket.createShipment({
    orderNumber: 'CN-TEST-1',
    customerName: 'Test User',
    address: '123 MG Road, Bengaluru',
    productName: 'Classic Shirt',
    qty: 1,
    price: 999,
  });
  assert.ok(shipment.awbCode);

  const track = await integrations.shiprocket.trackShipment(shipment.awbCode);
  assert.equal(track.awb, shipment.awbCode);
});

test('geoapify integration geocodes PIN/address in fallback mode and calculates distance', async () => {
  const mumbai = await integrations.geoapify.geocodeAddress({
    street: 'Fort',
    city: 'Mumbai',
    pin: '400001',
  });
  const delhi = await integrations.geoapify.geocodeAddress({
    street: 'Connaught Place',
    city: 'New Delhi',
    pin: '110001',
  });
  assert.equal(typeof mumbai.lat, 'number');
  assert.equal(typeof mumbai.lng, 'number');
  const distKm = integrations.geoapify.haversineKm(
    [mumbai.lng, mumbai.lat],
    [delhi.lng, delhi.lat],
  );
  assert.ok(distKm > 1000, `Expected > 1000 km, got ${distKm}`);
});
