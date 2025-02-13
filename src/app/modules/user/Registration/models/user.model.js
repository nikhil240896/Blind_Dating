// const mongoose = require("mongoose");

// const UserSchema = new mongoose.Schema(
//   {
//     firstName: { type: String, trim: true },
//     lastName:{
//       type: String,
//       // required: true,
//       trim: true,
//     },
//     phone: {
//       type: String,
//       required: true,
//       trim: true,
//       unique: true,
//     },
//     profile: {
//       type: String,
//       trim: true,
//     },
//     userName: {
//       type: String,
//       trim: true,
//       unique: true,
//     },
//     countryCode: { type: Number, required: true, default: 91 }, // 91
//     otp: { type: String, required: true, trim: true },
//     otpDate: { type: Date, required: true },
//     isVerified: { type: Boolean, default: false },
//     password: { type: String, required: true, trim: true },
//     age: {
//       type: Number,
//       // required:true,
//       min: 18,
//     },
//     currentCity: {
//       type: String,
//       // required:true,
//     },
//     homeTown: {
//       type: String,
//       // required:true,
//     },
//     spokenLanguage: [
//       {
//         type: String,
//         required: true,
//       },
//     ],
//     language:{
//       type: String,
//       // enum: ["English", "Hindi", "Spanish", "French", "Chinese"],
//       trim: true,
//     },
//     yourAge:{
//       type:String,
//       trim:true,
//     },
//     State:{
//       type:String,
//     },
//     City:{
//       type:String,
//     },
//     Country:{
//       type: String,
//     },
//     gender: {
//       type: String,
//       enum: ["male", "female", "Others"],
//       trim: true,
//     },
//     occupation: {
//       type: String,
//       trim: true,
//     },
//     resetPassword: { type: String, trim: true },
//     roleId: { type: Number, default: 0 }, // 0 for user , 1 for admin
//     role: {
//       type: String,
//       enum: ["user", "admin"],
//       default: "user",
//       trim: true,
//     },
//     isDeleted: { type: Boolean, default: false },
//   },
//   { timestamps: true }
// );

// const User = mongoose.model("User", UserSchema);
// module.exports = { User };

const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    firstName: { type: String, trim: true },
    lastName: {
      type: String,
      // required: true,
      trim: true,
    },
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
      trim: true,
      unique: true,
    },
    countryCode: { type: Number, required: true, default: 91 }, // 91 
    otp: { type: String, required: true, trim: true },
    otpDate: { type: Date, required: true },
    isVerified: { type: Boolean, default: false },
    password: { type: String, required: true, trim: true },
    age: {
      type: Number,
      // required:true,
      min: 18,
    },
    currentCity: {
      type: String,
      // required:true,
    },
    homeTown: {
      type: String,
      // required:true,
    },
    spokenLanguage: [
      {
        type: String,
        required: true,
      },
    ],
    language: {
      type: String,
      // enum: ["English", "Hindi", "Spanish", "French", "Chinese"],
      trim: true,
    },
    yourAge: {
      type: String,
      trim: true,
    },
    State: {
      type: String,
    },
    City: {
      type: String,
    },
    Country: {
      type: String,
    },
    hobbies: [{
      type: String,
      trim: true,
    }],
    gender: {
      type: String,
      enum: ["male", "female", "Others"],
      trim: true,
    },
    occupation: {
      type: String,
      trim: true,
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

    // Geo-location fields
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
  },
  { timestamps: true }
);

UserSchema.index({ location: "2dsphere" });

const User = mongoose.model("User", UserSchema);
module.exports = { User };
