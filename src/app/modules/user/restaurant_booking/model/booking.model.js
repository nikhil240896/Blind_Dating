const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Booking Schema
const bookingSchema = new Schema({
  //restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurant' },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'accepted', 'declined'], default: 'pending' },
  grouped: { type: Boolean, default: false },
  meetingDate: { type: Date, required: true },
  meetingConcluded : { type : Boolean, default : false},
  createdAt: { type: Date, default: Date.now }
});

bookingSchema.index({ status: 1, grouped: 1 });

const Booking = mongoose.model('Booking', bookingSchema);
module.exports = { Booking};
