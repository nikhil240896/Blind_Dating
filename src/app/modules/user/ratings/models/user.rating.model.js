const mongoose = require("mongoose");

const RatingSchema = new mongoose.Schema(
  {
    ratedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", 
      required: true,
    },
    ratedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", 
      required: true,
    },
    punctuality: {
      type: Number,
      min: 1,
      max: 5, 
      required: true,
    },
    politeness: {
      type: Number,
      min: 1,
      max: 5, 
      required: true,
    },
  },
  { timestamps: true }
);

// Create a compound index to ensure a user can rate another user only once
RatingSchema.index({ ratedUser: 1, punctuality: 1, politeness: 1 }); // , { unique: true }

const Rating = mongoose.model("Rating", RatingSchema);

module.exports = { Rating };
