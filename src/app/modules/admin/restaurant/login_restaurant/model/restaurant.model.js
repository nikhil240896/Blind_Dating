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
    required: true, 
    default: 2,     
  },
  location: {
    type: {
      type: String, 
      enum: ["Point"],
      default: "Point"
    },
    coordinates: {
      type: [Number], 
    },
  },
  restaurantFcmToken : { type : String, required : true },
  acceptedBooking: { type: Boolean, default: false },  // If restaurant accepts a booking
  available: { type: Boolean, default: true },
});

restaurantSchema.index({ location: "2dsphere" });

const admin_Restaurant = mongoose.model('Restaurant', restaurantSchema);
module.exports = { admin_Restaurant }; 