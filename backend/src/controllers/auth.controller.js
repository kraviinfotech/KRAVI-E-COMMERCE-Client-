const authService = require('../services/auth.service');

async function register(req, res, next) {
  try {
    const data = await authService.registerUser(req.body);
    res.status(201).json({ success: true, data });
  } catch (e) {
    next(e);
  }
}

async function login(req, res, next) {
  try {
    const data = await authService.loginUser(req.body);
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
}

async function updateProfile(req, res, next) {
  try {
    const user = await authService.updateUserProfile(req.body);
    res.json({ success: true, data: { user } });
  } catch (e) {
    next(e);
  }
}

async function forgotPassword(req, res, next) {
  try {
    const result = await authService.forgotPassword(req.body);
    res.json({ success: true, ...result });
  } catch (e) {
    next(e);
  }
}

async function resetPassword(req, res, next) {
  try {
    const result = await authService.resetPassword(req.body);
    res.json({ success: true, ...result });
  } catch (e) {
    next(e);
  }
}

module.exports = {
  register,
  login,
  updateProfile,
  forgotPassword,
  resetPassword,
};
