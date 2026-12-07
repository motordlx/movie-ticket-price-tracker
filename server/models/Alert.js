const mongoose = require('mongoose');


const alertSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  movieName: { type: String, required: true },
  city: { type: String, default: 'Indore' },
  
  budgetPerTicket: { type: Number, required: true },
  showtimeWindow: {
    type: String,
    enum: ['Any', 'Morning', 'Afternoon', 'Evening'],
    default: 'Any',
  },
  isActive: { type: Boolean, default: true },
  lastNotifiedAt: { type: Date, default: null },
  lastNotifiedPrice: { type: Number, default: null },
  createdAt: { type: Date, default: Date.now },
expiresAt: {
  type: Date,
  default: () => new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
},

});

module.exports = mongoose.model('Alert', alertSchema);
