const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  Group_Setting: {
    type: String,
    trim: true,
  },
  Pets: {
    type: String,
    trim: true,
  },
  You_go_out: {
    type: String,
    required: true,
    trim: true,
  },
  Spend_Weekends: {
    type: String,
    required: true,
    trim: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

const Personality = mongoose.model("PersonalityInterest", userSchema);
module.exports = { Personality };
