const mongoose = require("mongoose");

const GroupSchema = new mongoose.Schema({
  // restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
  users: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  size: { type: Number, enum: [6, 7, 8], required: true },
  meetingDate: { type: Date, required: true },
  groupAccepted : { type : Boolean, default : false},
  grouped : { type : Boolean, default : false},
  restaurantAssigned : { type : Boolean, default : false},
  meetingConcluded : { type : Boolean, default : false},
  groupCreatedBy: { type : String, enum : ["Automatically", "Admin"], default : "Automatically" },
  groupExtendedByAdmin : { type : Boolean, default : false },
  createdAt: { type: Date, default: Date.now },
});

const Group = mongoose.model("Group", GroupSchema);
module.exports = { Group };
