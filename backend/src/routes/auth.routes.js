const express = require('express');
const authController = require('../controllers/auth.controller');
const { validateAuthPayload } = require('../validators/request.validator');

const router = express.Router();

router.post('/register', validateAuthPayload, authController.register);
router.post('/login', validateAuthPayload, authController.login);
router.put('/profile', authController.updateProfile);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

module.exports = router;
