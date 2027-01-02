const taskQueue = require('../queues/task.queue');
const { email, sms } = require('../integrations');

let started = false;

function startNotificationWorker() {
  if (started) return;
  started = true;

  taskQueue.on('order.created', ({ customerEmail, order }) => {
    if (customerEmail) {
      email.sendOrderConfirmationEmail(customerEmail, order).catch(() => {});
    }
    sms.sendOrderStatusSms(order).catch(() => {});
  });

  taskQueue.on('order.statusChanged', ({ order }) => {
    sms.sendOrderStatusSms(order).catch(() => {});
  });
}

module.exports = { startNotificationWorker };
