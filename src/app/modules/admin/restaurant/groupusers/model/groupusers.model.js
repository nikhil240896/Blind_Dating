  const mongoose = require("mongoose");

<<<<<<< HEAD
const GroupSchema = new mongoose.Schema({
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
  users: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  size: { type: Number, enum: [6, 8], required: true },
  groupAcceptedByRestaurant: { type : Boolean, index : true, default : false }
});
=======
  const GroupSchema = new mongoose.Schema({
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
    users: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    size: { type: Number, enum: [6, 8], required: true },
    meetingDate : { type : Date, required: true },
    createdAt : { type : Date, default : Date.now},
  });
>>>>>>> 7de46fcca8d6d3948328be912d8adf982a8fdb73

  const Group = mongoose.model("Group", GroupSchema);
  module.exports = { Group };
