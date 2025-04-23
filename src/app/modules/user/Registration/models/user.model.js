const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    fullName: { type: String, trim: true },
    email: { type: String, trim: true },
    phone: { type: String, trim: true, unique: true }, // required: true
    profile: { type: String, trim: true },
    userName: {
      type: String, trim: true,
      // unique: true
    },
    countryCode: { type: Number, default: 91 }, // required: true
    otp: { type: String, trim: true }, // required: true
    otpDate: { type: Date, default: Date.now }, // required: true
    isVerified: { type: Boolean, default: false },
    password: { type: String, trim: true }, // required: true,
    age: { type: Number, min: 18 },
    currentCity: { type: String },
    homeTown: { type: String },
    spokenLanguage: [{ type: String }],
    language: { type: String, trim: true },

    online: { type: Boolean, default: false },

    yourAge: { type: String, trim: true },
    State: { type: String },
    City: { type: String },
    Country: { type: String },
    area: { type: String },

    hobbies: [{ type: String, trim: true }],
    mealPreference: { type: String, trim: true }, // "Vegetarian" ,"Non-Vegetarian" ,"Any"
    venuePreference: { type: String, trim: true }, // Food & Alcohol, Food Only
    budget: { type: String, required: true, enum: ["₹", "₹₹", "₹₹₹"], default: "₹" },
    gender: { type: String, trim: true }, // , enum: ["Male", "Female", "Others"]
    occupation: { type: String, trim: true },

    resetPassword: { type: String, trim: true },
    roleId: { type: Number, default: 0 }, // 0 for user , 1 for admin
    role: { type: String, enum: ["user", "admin"], default: "user", trim: true },
    isDeleted: { type: Boolean, default: false },
    blocked: { type: Boolean, default: false },
    userFcmToken: { type: String }, // required : true

    // Geo-location fields
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
      },
    },
  },
  { timestamps: true }
);

//UserSchema.index({ location: "2dsphere" });

const User = mongoose.model("User", UserSchema);
module.exports = { User };
