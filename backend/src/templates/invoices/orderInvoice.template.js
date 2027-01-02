function buildOrderInvoiceHtml(order) {
  const total = Number(order.price || 0) * Number(order.qty || 1);
  return `<!doctype html>
<html>
  <body style="font-family: Arial, sans-serif; padding: 24px;">
    <h1>CartNova Tax Invoice</h1>
    <p><strong>Order #:</strong> ${order.orderNumber}</p>
    <p><strong>Customer:</strong> ${order.customerName}</p>
    <p><strong>Delivery Address:</strong> ${order.address}</p>
    <p><strong>Item:</strong> ${order.productName} x ${order.qty}</p>
    <p><strong>Total:</strong> ₹${total.toLocaleString('en-IN')}</p>
    <p><strong>Status:</strong> ${order.status}</p>
  </body>
</html>`;
}

module.exports = { buildOrderInvoiceHtml };
