// The clock (Day 7). node-cron is the alarm clock; runAllChecks is the work.
// The schedule is every minute for now, so you can watch it work today.
// Day 9's MODE switch changes this to 10 seconds (demo) or 30-60 minutes (real).

const cron = require('node-cron');
const { runAllChecks } = require('./runAllChecks');

function startScheduler() {
  cron.schedule('*/1 * * * *', async () => {
    console.log('[tracker] tick', new Date().toLocaleTimeString());
    try {
      await runAllChecks();
    } catch (err) {
      console.error('[tracker] tick failed:', err.message);
    }
  });
  console.log('[tracker] scheduler started — checking every minute');
}

module.exports = { startScheduler };
