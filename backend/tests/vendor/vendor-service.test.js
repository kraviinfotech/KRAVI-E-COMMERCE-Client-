const test = require('node:test');
const assert = require('node:assert/strict');
const vendorService = require('../../src/services/vendor.service');

test('vendorService exposes product and order management functions', () => {
  assert.equal(typeof vendorService.getVendorProducts, 'function');
  assert.equal(typeof vendorService.createVendorProduct, 'function');
  assert.equal(typeof vendorService.updateVendorProduct, 'function');
  assert.equal(typeof vendorService.deleteVendorProduct, 'function');
  assert.equal(typeof vendorService.getVendorOrders, 'function');
});
