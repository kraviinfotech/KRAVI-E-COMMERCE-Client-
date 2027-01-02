const ROLES = ['customer', 'vendor', 'admin'];

const ORDER_STATUSES = ['Received', 'Accepted', 'Shipped', 'Delivered', 'Cancelled'];

const PRODUCT_STATUSES = ['draft', 'pending', 'approved', 'rejected'];

const DEMO_OTP = '123456';

const ADMIN_EMAIL = 'admin@gmail.com';

const ADMIN_DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || 'admin@123';

module.exports = {
  ROLES,
  ORDER_STATUSES,
  PRODUCT_STATUSES,
  DEMO_OTP,
  ADMIN_EMAIL,
  ADMIN_DEFAULT_PASSWORD,
};
