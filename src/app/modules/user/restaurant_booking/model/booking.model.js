const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Booking Schema
const bookingSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  //restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurant' },
  status: { type: String, enum: ['pending', 'accepted', 'declined'], default: 'pending' },
  grouped: { type: Boolean, default: false },
  bookingDate: { type: Date, required: true, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

bookingSchema.index({ status: 1, grouped: 1 });

const Booking = mongoose.model('Booking', bookingSchema);
module.exports = { Booking};
