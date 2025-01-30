const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  Diet: {
    type: String,
    enum: ["Food Only", "Alcohol", "Both"],
    trim: true,
  },
  Venue: {
    type: String.prototype,
    enum: ["All girls", "Yes"],
    trim: true,
  },
  Budget: {
    type: String,
    enum: ["500 INR or below", "500 INR to 1200 INR", "Above 1200 INR"],
    required: true, // Make sure a budget category is selected
    trim: true,
  },
});

const User = mongoose.model("User", userSchema);
module.exports = { User };
