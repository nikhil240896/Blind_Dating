const { msg } = require("../../../../../config/message");
const { Booking } = require("../model/booking.model");
const { Group } = require("../../../admin/restaurant/groupusers/model/groupusers.model");
const { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew } = require("../../../../util/getNextWednesday");


const createBooking = async (user) => {
  try {
    const userId = user._id;
  
    await Booking.create({
      userId,
      status: "pending",
      bookingDate: getNextWednesdayNew()
    });
  
    return {
      success: msg.success,
      message: `You have successfully placed your booking`,
    };
  } catch (error) {
    return { success: false, message: "Something went wrong" };
  }
}

const getAllBookingsWithGroupMemebers = async (user) => {
  try {
    const userId = user._id;

    const groups = await Group.find({ users: { $in: [userId] } }).populate('users', 'userName firstName lastName occupation gender hobbies').sort({ createdAt : -1});

    if (!groups || groups.length === 0) throw new Error('No booking group found');

    return {
      success: msg.success,
      groups: groups,
    };
  } catch (error) {
    return { success: false, message: "Something went wrong" };
  }
}

module.exports = {
  createBooking,
  getAllBookingsWithGroupMemebers
};
