const mongoose = require('mongoose');

const auctionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  startingPrice: { type: Number, required: true },
  currentPrice: { type: Number, default: function() { return this.startingPrice; } },
  endTime: { type: Date, required: true },
  status: { type: String, enum: ['active', 'ended'], default: 'active' },
  sellerId: { type: mongoose.Schema.Types.ObjectId, required: true },
  winnerId: { type: mongoose.Schema.Types.ObjectId, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Auction', auctionSchema);
