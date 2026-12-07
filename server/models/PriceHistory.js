const mongoose = require('mongoose');

const priceHistorySchema = new mongoose.Schema({
  alert: { type: mongoose.Schema.Types.ObjectId, ref: 'Alert', required: true },
  movieName: { type: String, required: true },
  theatre: { type: String, required: true },
  showTime: { type: String, required: true },
  price: { type: Number, required: true },
  checkedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('PriceHistory', priceHistorySchema);
