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
              // required: true,
            },
            coordinates: {
              type: [Number], // [longitude, latitude]
              // required: true,
            },
    },
});

const admin_Restaurant= mongoose.model('Restaurant',userSchema);
module.exports = {admin_Restaurant}; 