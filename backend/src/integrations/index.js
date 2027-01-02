const cloudinary = require('./cloudinary/cloudinary.service');
const email = require('./email/email.service');
const geoapify = require('./geoapify/geoapify.service');
const razorpay = require('./razorpay/razorpay.service');
const sms = require('./sms/sms.service');

function getIntegrationsStatus() {
  return {
    cloudinary: cloudinary.isConfigured(),
    email: email.isConfigured(),
    geoapify: geoapify.isConfigured(),
    razorpay: razorpay.isConfigured(),
    sms: sms.isConfigured(),
  };
}

module.exports = {
  cloudinary,
  email,
  geoapify,
  razorpay,
  sms,
  getIntegrationsStatus,
};
