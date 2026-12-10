 
const PRICES = [350, 320, 290, 260, 230];

// One show per window, so Day 7 can test its window filter:
// Morning (11:00 AM), Afternoon (3:30 PM), Evening (7:30 PM).
// Theatre name is a demo placeholder — the real name comes with PVR.
const SHOWS = [
  { theatre: 'PVR Indore (demo)', showTime: '11:00 AM' },
  { theatre: 'PVR Indore (demo)', showTime: '3:30 PM' },
  { theatre: 'PVR Indore (demo)', showTime: '7:30 PM' },
];

const counters = new Map();

function counterKey(movie, city, date) {
  return `${String(movie).toLowerCase().trim()}|${city}|${date}`;
}

async function getPrice(movie, city, date) {
  if (!movie) {
    return [];
  }
  const key = counterKey(movie, city, date);
  const checkNumber = (counters.get(key) || 0) + 1;
  counters.set(key, checkNumber);
  // Step down the list, then stay on the last price (Rs 230).
  const index = Math.min(checkNumber - 1, PRICES.length - 1);
  const price = PRICES[index];
  return SHOWS.map((show) => ({
    theatre: show.theatre,
    showTime: show.showTime,
    price,
  }));
}

// For Day 9 (fresh demo run): forget the checks for one movie+date,
// so its next call starts again at Rs 350.
function resetDemoPrices(movie, city, date) {
  counters.delete(counterKey(movie, city, date));
}

module.exports = { getPrice, resetDemoPrices };


