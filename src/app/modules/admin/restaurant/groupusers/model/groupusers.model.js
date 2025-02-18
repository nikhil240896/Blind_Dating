const mongoose = require("mongoose");

const GroupSchema = new mongoose.Schema({
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
  users: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  size: { type: Number, enum: [6, 8], required: true },
  groupAcceptedByRestaurant: { type : Boolean, index : true, default : false }
});

const Group = mongoose.model("Group", GroupSchema);
module.exports = { Group };
