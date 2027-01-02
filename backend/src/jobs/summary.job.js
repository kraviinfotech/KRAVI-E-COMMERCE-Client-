const adminService = require('../services/admin.service');

async function runDailySummaryJob() {
  const summary = await adminService.getPlatformSummary();
  return { ranAt: new Date().toISOString(), summary };
}

module.exports = { runDailySummaryJob };
