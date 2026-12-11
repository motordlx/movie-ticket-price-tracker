
const Alert = require('../models/Alert');
const PriceHistory = require('../models/PriceHistory');
const { getPrice } = require('./getPrice');

// Which date to check: tomorrow, as 'YYYY-MM-DD'.
// Alerts have no preferredDate (7 Dec redesign), so the tracker checks
// on a rolling basis — tomorrow is the next bookable day. The same date
// string every tick is what keeps one movie's demo counter stepping down
// instead of restarting at Rs 350.
function tomorrowDate() {
  const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return d.toISOString().slice(0, 10);
}

// '11:00 AM' -> Morning, '3:30 PM' -> Afternoon, '7:30 PM' -> Evening.
// Morning = before 12 PM, Afternoon = 12-5 PM, Evening = 5-11 PM.
function windowOf(showTime) {
  const [time, meridiem] = showTime.split(' ');
  let [hour] = time.split(':').map(Number);
  if (meridiem === 'PM' && hour !== 12) hour += 12;
  if (meridiem === 'AM' && hour === 12) hour = 0;
  if (hour < 12) return 'Morning';
  if (hour < 17) return 'Afternoon';
  return 'Evening';
}

async function runAllChecks() {
  const now = new Date();
  // Only alerts that are still alive: active, and not past their 14-day deadline.
  const alerts = await Alert.find({ isActive: true, expiresAt: { $gt: now } });
  const date = tomorrowDate();

  for (const alert of alerts) {
    const shows = await getPrice(alert.movieName, alert.city, date);

    // Filter FIRST, then compare: a show outside the alert's window
    // can never trigger the email, so it never reaches the comparison.
    // 'Any' means every show counts.
    const inWindow =
      alert.showtimeWindow === 'Any'
        ? shows
        : shows.filter((s) => windowOf(s.showTime) === alert.showtimeWindow);

    // Save EVERY in-window price, not only drops. PriceHistory is the
    // record of what was checked — Day 9's graph draws from it, and a
    // flat line at Rs 350 is itself useful evidence that nothing dropped.
    // Out-of-window shows are not saved: they could never trigger this
    // alert, so saving them would only confuse the graph.
    for (const show of inWindow) {
      await PriceHistory.create({
        alert: alert._id,
        movieName: alert.movieName,
        theatre: show.theatre,
        showTime: show.showTime,
        price: show.price,
        checkedAt: new Date(),
      });
    }

        if (inWindow.length === 0) {
      console.log(`[tracker] ${alert.movieName}: no shows in ${alert.showtimeWindow} window`);
      continue;
    }

    const lowest = Math.min(...inWindow.map((s) => s.price));
    if (lowest <= alert.budgetPerTicket) {
      console.log(
        `[tracker] WOULD EMAIL: ${alert.movieName} at Rs ${lowest} (budget Rs ${alert.budgetPerTicket})`
      );
    } else {
      console.log(
        `[tracker] No drop yet: ${alert.movieName} lowest Rs ${lowest} (budget Rs ${alert.budgetPerTicket})`
      );
    }
  }
}

module.exports = { runAllChecks };


