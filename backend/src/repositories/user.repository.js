const User = require('../models/user.model');
const { buildIdentifierQuery } = require('../utils/identifier');

function findByIdentifierAndRole(identifier, role) {
  const idQuery = buildIdentifierQuery(identifier);
  if (!idQuery) return Promise.resolve(null);
  return User.findOne({ role, ...idQuery });
}

function findOtherRoleByIdentifier(identifier, role) {
  const idQuery = buildIdentifierQuery(identifier);
  if (!idQuery) return Promise.resolve(null);
  return User.findOne({ role: { $ne: role }, ...idQuery });
}

function createUser(payload) {
  return User.create(payload);
}

function findUserById(id) {
  return User.findById(id);
}

module.exports = {
  findByIdentifierAndRole,
  findOtherRoleByIdentifier,
  createUser,
  findUserById,
};
