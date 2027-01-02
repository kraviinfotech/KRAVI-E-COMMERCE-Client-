const { ROLES, ORDER_STATUSES } = require('../constants/roles');
const { createHttpError } = require('../utils/identifier');

function validateAuthPayload(req, res, next) {
  const { identifier, mobile, email, password, role } = req.body || {};
  const rawId = identifier || mobile || email;
  if (!rawId || !password || !ROLES.includes(role)) {
    return next(createHttpError(400, 'Mobile or email, password and role are required'));
  }
  return next();
}

function validateOrderPayload(req, res, next) {
  const { items, address } = req.body || {};
  if (!Array.isArray(items) || items.length === 0 || !address) {
    return next(createHttpError(400, 'Order items and delivery address are required'));
  }
  return next();
}

function validateOrderStatusPayload(req, res, next) {
  if (!ORDER_STATUSES.includes(req.body?.status)) {
    return next(createHttpError(400, 'Invalid order status'));
  }
  return next();
}

module.exports = {
  validateAuthPayload,
  validateOrderPayload,
  validateOrderStatusPayload,
};
