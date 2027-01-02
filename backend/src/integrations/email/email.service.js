const {
  buildOtpEmailTemplate,
  buildOrderConfirmationEmailTemplate,
} = require('../../templates/emails/orderConfirmation.template');

function isConfigured() {
  return Boolean(process.env.EMAIL_API_URL && process.env.EMAIL_API_KEY);
}

async function sendEmail({ to, subject, text, html }) {
  if (!to || !subject) {
    const err = new Error('Recipient email and subject are required');
    err.status = 400;
    throw err;
  }

  if (!isConfigured()) {
    console.log(`[Email:dev] To=${to} | Subject=${subject}`);
    return { delivered: false, mode: 'dev-log', to, subject };
  }

  const res = await fetch(process.env.EMAIL_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.EMAIL_API_KEY}`,
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM || 'no-reply@cartnova.in',
      to,
      subject,
      text,
      html,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    const err = new Error(`Email provider error: ${body || res.statusText}`);
    err.status = 502;
    throw err;
  }

  return { delivered: true, mode: 'live', to, subject };
}

function sendOtpEmail(to, otp) {
  return sendEmail({ to, ...buildOtpEmailTemplate(otp) });
}

function sendOrderConfirmationEmail(to, order) {
  return sendEmail({ to, ...buildOrderConfirmationEmailTemplate(order) });
}

module.exports = {
  isConfigured,
  sendEmail,
  sendOtpEmail,
  sendOrderConfirmationEmail,
};
