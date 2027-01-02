const crypto = require('crypto');
const User = require('../models/user.model');
const userRepository = require('../repositories/user.repository');
const { email: emailIntegration, sms: smsIntegration } = require('../integrations');
const { DEMO_OTP, ROLES, ADMIN_EMAIL, ADMIN_DEFAULT_PASSWORD } = require('../constants/roles');
const {
  normalizeIdentifier,
  buildIdentifierQuery,
  createHttpError,
} = require('../utils/identifier');

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(String(password), salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

function sanitizeUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    mobile: user.mobile || '',
    email: user.email || '',
    role: user.role,
  };
}

async function findByIdentifierAndRole(identifier, role) {
  const idQuery = buildIdentifierQuery(identifier);
  if (!idQuery) return null;
  return User.findOne({ role, ...idQuery });
}

async function registerUser({ name, identifier, mobile, email, password, role }) {
  const rawId = identifier || mobile || email;
  if (!name?.trim() || !rawId || !password || !ROLES.includes(role)) {
    throw createHttpError(400, 'Full name, mobile/email, password and role are required');
  }

  const clean = normalizeIdentifier(rawId);
  if (role === 'admin') {
    if (clean !== ADMIN_EMAIL) {
      throw createHttpError(403, 'Only Admin@gmail.com is allowed for Admin access.', 'ADMIN_RESTRICTED');
    }
    const anyAdmin = await User.findOne({ role: 'admin' });
    if (anyAdmin) {
      throw createHttpError(
        409,
        'Admin account (Admin@gmail.com) already exists. Please sign in.',
        'ACCOUNT_EXISTS',
      );
    }
  }

  const existing = await findByIdentifierAndRole(rawId, role);
  if (existing) {
    throw createHttpError(
      409,
      `A ${role} account already exists for this number/email. Please sign in.`,
      'ACCOUNT_EXISTS',
    );
  }

  const isEmail = clean.includes('@');
  const user = await userRepository.createUser({
    name: name.trim(),
    mobile: isEmail ? normalizeIdentifier(mobile || '') : clean,
    email: isEmail ? clean : normalizeIdentifier(email || ''),
    passwordHash: hashPassword(password),
    role,
  });

  return {
    accessToken: `demo-${role}-${Date.now()}`,
    user: sanitizeUser(user),
  };
}

async function loginUser({ identifier, mobile, email, password, role, name }) {
  const rawId = identifier || mobile || email;
  if (!rawId || !password || !ROLES.includes(role)) {
    throw createHttpError(400, 'Mobile or email, password and role are required');
  }

  const clean = normalizeIdentifier(rawId);
  if (role === 'admin' && clean !== ADMIN_EMAIL) {
    throw createHttpError(403, 'Only Admin@gmail.com is allowed for Admin sign in.', 'ADMIN_RESTRICTED');
  }

  let existing = await findByIdentifierAndRole(rawId, role);
  if (role === 'admin' && !existing && clean === ADMIN_EMAIL) {
    existing = await userRepository.createUser({
      name: 'CartNova Admin',
      mobile: '',
      email: ADMIN_EMAIL,
      passwordHash: hashPassword(ADMIN_DEFAULT_PASSWORD),
      role: 'admin',
    });
  }
  if (!existing) {
    const idQuery = buildIdentifierQuery(rawId);
    const otherRoleUser = idQuery ? await User.findOne({ role: { $ne: role }, ...idQuery }) : null;
    if (otherRoleUser) {
      throw createHttpError(
        404,
        `This number/email is registered as ${otherRoleUser.role}. Switch to the ${otherRoleUser.role} tab to sign in, or create a ${role} account.`,
        'WRONG_ROLE',
      );
    }
    throw createHttpError(
      404,
      'New account detected — please enter your Full Name once to continue.',
      'USER_NOT_FOUND',
    );
  }

  if (!verifyPassword(password, existing.passwordHash)) {
    throw createHttpError(401, 'Incorrect password. Try again or use Forgot password.', 'INVALID_PASSWORD');
  }

  if (name && name.trim() && name.trim() !== existing.name) {
    existing.name = name.trim();
    await existing.save();
  }

  return {
    accessToken: `demo-${role}-${Date.now()}`,
    user: sanitizeUser(existing),
  };
}

async function updateUserProfile({ id, mobile, email, role, name }) {
  if (!role || !['customer', 'vendor', 'admin'].includes(role)) {
    throw createHttpError(400, 'Valid role is required');
  }

  let user = id ? await User.findById(id) : null;
  if (!user && (mobile || email)) {
    user = await findByIdentifierAndRole(mobile || email, role);
  }
  if (!user) {
    throw createHttpError(404, 'User not found');
  }

  if (name?.trim()) user.name = name.trim();
  if (typeof email === 'string') {
    user.email = email.trim().toLowerCase();
  }
  await user.save();

  return sanitizeUser(user);
}

async function forgotPassword({ identifier, mobile, email }) {
  const rawId = identifier || mobile || email;
  if (!rawId) {
    throw createHttpError(400, 'Mobile number or email is required');
  }
  const clean = normalizeIdentifier(rawId);
  if (clean.includes('@')) {
    await emailIntegration.sendOtpEmail(clean, DEMO_OTP).catch(() => {});
  } else {
    await smsIntegration.sendOtpSms(clean, DEMO_OTP).catch(() => {});
  }
  return {
    message: 'OTP sent successfully',
    demoOtp: DEMO_OTP,
  };
}

async function resetPassword({ identifier, mobile, email, role, otp, newPassword }) {
  const rawId = identifier || mobile || email;
  if (!rawId || otp !== DEMO_OTP || !newPassword) {
    throw createHttpError(400, 'Valid mobile/email, OTP and new password are required');
  }

  const query = buildIdentifierQuery(rawId);
  const filter = role ? { role, ...query } : query;
  const user = await User.findOne(filter);
  if (!user) {
    throw createHttpError(404, 'No matching account found for password reset');
  }

  user.passwordHash = hashPassword(newPassword);
  await user.save();
  return { message: 'Password reset successfully' };
}

module.exports = {
  registerUser,
  loginUser,
  updateUserProfile,
  forgotPassword,
  resetPassword,
};
