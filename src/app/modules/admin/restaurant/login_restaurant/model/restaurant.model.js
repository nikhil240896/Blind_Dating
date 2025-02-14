const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    Name:{
        type:String,
        required:true,
        trim:true,
    },
    GSTnumber:{
        type:String,
        required:true,
        trim:true,
    },
    id:{
        type:String,
        required:true,
        trim:true,
    },
    password:{
        type:String,
        required:true,
        trim:true,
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

const admin_Restaurant= mongoose.model('Restaurant',userSchema);
module.exports = {admin_Restaurant}; 