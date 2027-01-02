function buildOtpEmailTemplate(otp) {
  return {
    subject: 'Your CartNova Password Reset OTP',
    text: `Your CartNova OTP is ${otp}. Do not share this code with anyone.`,
    html: `<p>Your CartNova OTP is <strong>${otp}</strong>. Do not share this code with anyone.</p>`,
  };
}

function buildOrderConfirmationEmailTemplate(order) {
  return {
    subject: `Order Confirmed: ${order.orderNumber}`,
    text: `Hi ${order.customerName}, your order ${order.orderNumber} for ${order.productName} (Qty: ${order.qty}) has been received.`,
    html: `<h2>Order Confirmed</h2><p>Hi ${order.customerName}, your order <strong>${order.orderNumber}</strong> for ${order.productName} (Qty: ${order.qty}) has been received.</p>`,
  };
}

module.exports = {
  buildOtpEmailTemplate,
  buildOrderConfirmationEmailTemplate,
};
