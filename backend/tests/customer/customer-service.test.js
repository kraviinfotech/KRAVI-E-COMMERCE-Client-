const test = require('node:test');
const assert = require('node:assert/strict');
const customerService = require('../../src/services/customer.service');

test('customerService exposes catalog, categories, and product lookup methods', () => {
  assert.equal(typeof customerService.getCategories, 'function');
  assert.equal(typeof customerService.getCatalog, 'function');
  assert.equal(typeof customerService.getProductById, 'function');
});
