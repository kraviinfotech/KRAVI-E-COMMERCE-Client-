const test = require('node:test');
const assert = require('node:assert/strict');
const adminService = require('../../src/services/admin.service');

test('adminService.updateProductStatus rejects invalid product status', async () => {
  await assert.rejects(
    () => adminService.updateProductStatus('000000000000000000000000', 'invalid-status'),
    (err) => err.status === 400,
  );
});
