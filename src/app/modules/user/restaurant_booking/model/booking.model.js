const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Booking Schema
const bookingSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'accepted', 'declined'], default: 'pending' },
  grouped: { type: Boolean, default: false }, // means a group has been assigned
  temporaryGrouped: { type: Boolean, default: false }, // means he has been assigned to a temp group
  meetingDate: { type: Date, required: true },
  meetingConcluded : { type : Boolean, default : false},
  createdAt: { type: Date, default: Date.now }
});

bookingSchema.index({ status: 1, grouped: 1, temporaryGrouped : 1, meetingDate : 1 });

const Booking = mongoose.model('Booking', bookingSchema);
module.exports = { Booking};
