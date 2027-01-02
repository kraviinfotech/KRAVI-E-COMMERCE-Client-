require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { connectDatabase } = require('./config/database');
const authRoutes = require('./routes/auth.routes');
const catalogRoutes = require('./routes/catalog.routes');
const vendorRoutes = require('./routes/vendor.routes');
const adminRoutes = require('./routes/admin.routes');
const orderRoutes = require('./routes/order.routes');
const uploadRoutes = require('./routes/upload.routes');
const paymentRoutes = require('./routes/payment.routes');
const shippingRoutes = require('./routes/shipping.routes');
const storefrontRoutes = require('./routes/storefront.routes');
const { getIntegrationsStatus } = require('./integrations');
const { startNotificationWorker } = require('./workers/notification.worker');
const { notFoundHandler, errorHandler } = require('./middleware/error.middleware');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/v1/health', (req, res) =>
  res.json({
    success: true,
    service: 'cartnova-api',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'not-connected',
    integrations: getIntegrationsStatus(),
  }),
);

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1', catalogRoutes);
app.use('/api/v1/vendors', vendorRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/upload', uploadRoutes);
app.use('/api/v1/payments', paymentRoutes);
app.use('/api/v1/shipping', shippingRoutes);
app.use('/api/v1/storefront', storefrontRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

startNotificationWorker();

connectDatabase()
  .then(() =>
    app.listen(process.env.PORT || 5000, () =>
      console.log('CartNova API running on http://localhost:' + (process.env.PORT || 5000)),
    ),
  )
  .catch((e) => {
    console.error('Database connection failed:', e.message);
    process.exit(1);
  });
