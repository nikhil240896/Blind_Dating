const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  Diet: { type: String, enum: ["Veg Only" ,"Non-Veg Only" ,"No Restrictions"], required: true, trim: true},
  Venue:{ type:String, enum:["Food only", "Alochol", "Both"], required: true, trim : true },
  All_girls: { type: String, enum: ["No", "Yes"], trim: true },
  Budget: { type: String, enum: ["₹", "₹₹", "₹₹₹"], required: true, trim: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});

const userInterest = mongoose.model("UserInterest", userSchema);
module.exports = { userInterest };
