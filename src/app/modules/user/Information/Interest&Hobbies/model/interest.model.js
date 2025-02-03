const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  Diet: {
    type: String,
    enum: ["Food Only", "Alcohol", "Both"],
    trim: true,
  },
  Venue: {
    type: String,
    enum: ["All girls", "Yes"],
    trim: true,
  },
  Budget: {
    type: String,
    enum: ["500 INR or below", "500 INR to 1200 INR", "Above 1200 INR"],
    required: true,
    trim: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

const userInterest = mongoose.model("UserInterest", userSchema);
module.exports = { userInterest };
