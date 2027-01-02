const test = require('node:test');
const assert = require('node:assert/strict');
const { errorHandler } = require('../../src/middleware/error.middleware');

test('errorHandler masks internal 500 error details from clients', () => {
  let statusCode = 0;
  let body = null;
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json(payload) {
      body = payload;
    },
  };

  const originalError = console.error;
  console.error = () => {};
  try {
    errorHandler(new Error('sensitive db connection string'), {}, res, () => {});
  } finally {
    console.error = originalError;
  }

  assert.equal(statusCode, 500);
  assert.equal(body.success, false);
  assert.equal(body.message, 'Internal server error');
});
