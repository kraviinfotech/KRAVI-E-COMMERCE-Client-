function isConfigured() {
  return Boolean(process.env.SMS_API_URL && process.env.SMS_API_KEY);
}

async function sendSms({ to, message }) {
  if (!to || !message) {
    const err = new Error('Recipient mobile number and message are required');
    err.status = 400;
    throw err;
  }

  if (!isConfigured()) {
    console.log(`[SMS:dev] To=${to} | Message=${message}`);
    return { delivered: false, mode: 'dev-log', to };
  }

  const res = await fetch(process.env.SMS_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.SMS_API_KEY}`,
    },
    body: JSON.stringify({ to, message }),
  });

  if (!res.ok) {
    const body = await res.text();
    const err = new Error(`SMS provider error: ${body || res.statusText}`);
    err.status = 502;
    throw err;
  }

  return { delivered: true, mode: 'live', to };
}

function sendOtpSms(mobile, otp) {
  return sendSms({
    to: mobile,
    message: `Your CartNova verification OTP is ${otp}.`,
  });
}

function sendOrderStatusSms(order) {
  if (!order?.customerMobile) return Promise.resolve({ skipped: true });
  return sendSms({
    to: order.customerMobile,
    message: `CartNova Order ${order.orderNumber} status: ${order.status}.`,
  });
}

module.exports = {
  isConfigured,
  sendSms,
  sendOtpSms,
  sendOrderStatusSms,
};
