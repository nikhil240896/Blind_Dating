const mongoose = require('mongoose');
const restaurantSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  restaurantName: { type: String, required: true, trim: true },
  username:{ type: String, required: true, trim: true },
  managerNumber: { type: String, required: true, trim: true },
  contactName: { type: String, required: true, trim: true },
  backupNumber: { type: String, required: true, trim: true },
  budgetRange : { type : String, required : true, enum : ["₹", "₹₹", "₹₹₹"], default : "₹" },
  //budgetRange : { type : String, required : true, enum : ["Low", "Medium", "High"], default : "Low" },

  gstNumber: { type: String, required: true, trim: true },
  password: { type: String, required: true, trim: true },
  roleId: { type: Number, required: true, default: 2 },   

  state: { type: String, trim: true },
  city: { type: String, trim: true },
  area: { type: String, trim: true },
  locality: { type: String, trim: true },
  street: { type: String, trim: true },

  location: {
    type: { type: String, enum: ["Point"], default: "Point" },
    coordinates: { type: [Number] },
  },
  restaurantFcmToken : { type : String, default : "" },
  acceptedBooking: { type: Boolean, default: false },  // If restaurant accepts a booking
  available: { type: Boolean, default: true },
  isDelete: { type: Boolean, default: false },
});

restaurantSchema.index({ location: "2dsphere" });

const admin_Restaurant = mongoose.model('Restaurant', restaurantSchema);
module.exports = { admin_Restaurant }; 