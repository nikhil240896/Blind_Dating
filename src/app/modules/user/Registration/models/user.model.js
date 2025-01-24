const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    profile: {
      type: String,
      trim: true,
    },
    userName: {
      type: String,
      // required: true,
      trim: true,
      unique: true,
    },
    countryCode: { type: Number, required: true, default: 91 }, // 91
    otp: { type: String, required: true, trim: true },
    otpDate: { type: Date, required: true },
    isVerified: { type: Boolean, default: false },
    password: { type: String, required: true, trim: true },
    age:{
      type:Number,
      // required:true,
      min:18,
    },
    currentCity:{
      type:String,
      // required:true,
    },
    homeTown:{
      type: String,
      // required:true,
    },
    spokenLanguage:[{
      type: String,
      required:true,
    }],
    gender:{
      type: String,
      enum: ['male', 'female','Others'],
      trim: true,
    },
    occupation:{
      type:String,
      enum:[ 'Undergraduate ',' Postgraduate ',' WorkingProfessional','Entrepreneur',
      ' homemaker ',' selfemployed ',' taking-a-break' ],
      trim:true,
    },
    resetPassword: { type: String, trim: true },
    roleId: { type: Number, default: 0 }, // 0 for user , 1 for admin
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
      trim: true,
    },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);


const User = mongoose.model("User", UserSchema);
module.exports = { User };
