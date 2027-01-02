const test = require('node:test');
const assert = require('node:assert/strict');
const authService = require('../../src/services/auth.service');

test('registerUser rejects missing required fields', async () => {
  await assert.rejects(
    () => authService.registerUser({ name: '', identifier: '', password: '', role: 'customer' }),
    (err) => err.status === 400,
  );
});

test('loginUser rejects invalid role', async () => {
  await assert.rejects(
    () => authService.loginUser({ identifier: '9876543211', password: 'secret', role: 'superadmin' }),
    (err) => err.status === 400,
  );
});

test('admin login and register only allow Admin@gmail.com', async () => {
  await assert.rejects(
    () =>
      authService.loginUser({
        identifier: 'other@gmail.com',
        password: 'secret',
        role: 'admin',
      }),
    (err) => err.status === 403 && err.code === 'ADMIN_RESTRICTED',
  );

  await assert.rejects(
    () =>
      authService.registerUser({
        name: 'Fake Admin',
        identifier: 'other@gmail.com',
        password: 'secret',
        role: 'admin',
      }),
    (err) => err.status === 403 && err.code === 'ADMIN_RESTRICTED',
  );
});

test('resetPassword rejects invalid OTP', async () => {
  await assert.rejects(
    () =>
      authService.resetPassword({
        identifier: '9876543211',
        otp: '000000',
        newPassword: 'newpassword123',
      }),
    (err) => err.status === 400,
  );
});
