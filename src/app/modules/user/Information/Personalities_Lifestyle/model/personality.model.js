const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  groupSetting: [{ type: String, trim: true }],
  pets: [{ type: String, trim: true }],
  outingFrequency: [{ type: String, required: true, trim: true }],
  weekendActivities: [{ type: String, required: true, trim: true }],
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

});

const Personality = mongoose.model("PersonalityInterest", userSchema);
module.exports = { Personality };
