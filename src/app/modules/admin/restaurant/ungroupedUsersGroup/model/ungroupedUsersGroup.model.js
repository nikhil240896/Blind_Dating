const mongoose = require("mongoose");

const UngroupedUsersGroupSchema = new mongoose.Schema({
  users: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  size: { type: Number, enum: [6, 7, 8], required: true },
  meetingDate: { type: Date, required: true },
  groupAssigned: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

const UngroupedUsersGroup = mongoose.model("UngroupedUsersGroup", UngroupedUsersGroupSchema);
module.exports = { UngroupedUsersGroup };
