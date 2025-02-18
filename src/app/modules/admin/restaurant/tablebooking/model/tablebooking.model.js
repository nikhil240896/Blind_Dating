const mongoose = require("mongoose");

const tableBookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },
    numberOfPeople: {
      type: Number,
      required: true,
      default: 6,
    },
    date: {
      type: Date,
      required: true,
    },
    meetingDate : {
      type : Date, 
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const TableBooking = mongoose.model("TableBooking", tableBookingSchema);

module.exports = { TableBooking };
