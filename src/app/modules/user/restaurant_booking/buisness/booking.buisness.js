const { msg } = require("../../../../../config/message");
const { Booking } = require("../model/booking.model");
const { Group } = require("../../../admin/restaurant/groupusers/model/groupusers.model");
const { Rating } = require("../../ratings/models/user.rating.model");
const { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew } = require("../../../../util/getNextWednesday");
const moment = require('moment-timezone');


const createBooking = async (user) => {
  try {
    const userId = user._id;

    const currentTime = moment().tz("Asia/Kolkata");

    
    // // Check if the current time is between 8:00 PM on Tuesday and 12:00 AM on Thursday
    // const isTuesdayAfter8PM = currentTime.day() === 2 && currentTime.hour() >= 20; // Tuesday after 8:00 PM
    // const isBeforeThursdayMidnight = currentTime.day() === 4 && currentTime.hour() === 0 && currentTime.minute() === 0; // Before 12:00 AM Thursday
    
    // // If it's not within the allowed time, reject the booking
    // if (!(isTuesdayAfter8PM || isBeforeThursdayMidnight)) {
    //   return { success: false, message: "Booking is only allowed after 8:00 PM on Tuesday and before 12:00 AM on Thursday." };
    // }


    // Block booking between Tuesday 8 PM and Thursday 12 AM
    const isAfterTuesday8PM = currentTime.day() === 2 && currentTime.hour() >= 20; // After Tuesday 8 PM
    const isBeforeThursdayMidnight = currentTime.day() === 4 && currentTime.hour() < 0; // Before 12 AM Thursday

    if (isAfterTuesday8PM || isBeforeThursdayMidnight) {
      return { 
        success: false, 
        message: "Booking is NOT allowed between Tuesday 8:00 PM and Thursday 12:00 AM (IST)." 
      };
    }

  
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

// const getAllBookingsWithGroupMemebers = async (user) => {
//   try {
//     const userId = user._id;

//     const groups = await Group.find({ users: { $in: [userId] } }).populate('users', 'userName firstName lastName occupation gender hobbies').sort({ createdAt : -1});

//     if (!groups || groups.length === 0) throw new Error('No booking group found');

//     return {
//       success: msg.success,
//       groups: groups,
//     };
//   } catch (error) {
//     return { success: false, message: "Something went wrong" };
//   }
// }

const getAllBookingsWithGroupMemebers = async (user) => {
  try {
    const userId = user._id;

    const groups = await Group.find({ users: { $in: [userId] } })
      .populate('users', 'userName firstName lastName occupation gender hobbies') 
      .lean() // Use lean to get plain JavaScript objects
      .sort({ createdAt: -1 });

    if (!groups || groups.length === 0) {
      return { message: "No booking group found" };
    };

    // Calculate average ratings for each user in the group
    for (let group of groups) {

      group.users = group.users.filter(userInGroup => userInGroup._id.toString() !== userId.toString());

      for (let userInGroup of group.users) {
        // Get the average punctuality and politeness ratings for the user
        const ratings = await Rating.aggregate([
          { $match: { ratedUser: userInGroup._id } }, // Match ratings where the ratedUser is the userInGroup
          {
            $group: {
              _id: "$ratedUser", // Group by ratedUser to calculate averages for each user
              avgPunctuality: { $avg: "$punctuality" }, 
              avgPoliteness: { $avg: "$politeness" }, 
            },
          },
        ]);

        // Attach the calculated averages to the userInGroup object
        if (ratings.length > 0) {
          userInGroup.avgPunctuality = ratings[0].avgPunctuality;
          userInGroup.avgPoliteness = ratings[0].avgPoliteness;
        } else {
          // If no ratings are found for the user, set averages to null or 0 default value
          userInGroup.avgPunctuality = 0;
          userInGroup.avgPoliteness = 0;
        }
      }
    }

    return {
      success: true,
      groups: groups,
    };
  } catch (error) {
    return { success: false, message: "Something went wrong", error: error.message };
  }
};



module.exports = {
  createBooking,
  getAllBookingsWithGroupMemebers
};
