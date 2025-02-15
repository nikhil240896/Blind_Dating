const mongoose = require('mongoose');
const restaurantSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  Name: {
    type: String,
    required: true,
    trim: true,
  },
  GSTnumber: {
    type: String,
    required: true,
    trim: true,
  },
  id: {
    type: String,
    required: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    trim: true,
  },
  roleId: {
    type: Number,
    required: true, // (Optional) Ensure roleId is always provided
    default: 2,     // (Optional) Set a default value if needed
  },
  location: {
    type: {
      type: String, // "Point"
      enum: ["Point"],
      default: "Point"
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
    },
  },
  acceptedBooking: { type: Boolean, default: false },  // If restaurant accepts a booking
  available: { type: Boolean, default: true },
});

restaurantSchema.index({ location: "2dsphere" });

const admin_Restaurant = mongoose.model('Restaurant', restaurantSchema);
module.exports = { admin_Restaurant }; 