const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  hobbies: [{
    type: String,
    trim: true,
  }],
  Movies:[ {
    type: String,
    trim: true,
  }],
  Music: [{
    type: String,
    required: true,
    trim: true,
  }],
  Cuisine: [{
    type: String,
    required: true,
    trim: true,
  }],
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
});

const Hobbies = mongoose.model("HobbiesInterest", userSchema);
module.exports = { Hobbies };
