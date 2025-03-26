const mongoose = require("mongoose");

const RestaurantAssignmentSchema = new mongoose.Schema({

  groupId: { type: mongoose.Schema.Types.ObjectId, ref: "Group", required: true },
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
  status: { type: String, enum: ["Pending", "Accept", "Reject"], default: "Pending" }, 
  groupSize : { type : Number },
  meetingDate : { type : Date },
  meetingConcluded : { type : Boolean, default : false},
  restaurantAssignedBy: { type : String, enum : ["Automatically", "Admin"], default : "Automatically" },
  createdAt : { type : Date, default : Date.now },

});

const RestaurantAssignment = mongoose.model("RestaurantAssignment", RestaurantAssignmentSchema);

module.exports = { RestaurantAssignment };