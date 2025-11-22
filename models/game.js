const mongoose = require('mongoose');

const GameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  coverUrl: { type: String },
  platform: { type: String },
  description: { type: String },
  completed: { type: Boolean, default: false },
  rating: { type: Number, min: 0, max: 5, default: 0 },
  hoursPlayed: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Game', GameSchema);
