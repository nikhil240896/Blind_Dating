const { msg } = require("../../../../../config/message");
const { User } = require("../../Registration/models/user.model");
const { Booking } = require("../model/booking.model");
const { Group } = require("../../../admin/restaurant/groupusers/model/groupusers.model");
const { Rating } = require("../../ratings/models/user.rating.model");
const { RestaurantAssignment } = require("../../../admin/restaurant/restaurantAssignment/model/restaurantAssignment.model");
const { admin_Restaurant } = require("../../../admin/restaurant/login_restaurant/model/restaurant.model");
const { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew } = require("../../../../util/getNextWednesday");
const moment = require('moment-timezone');


const createBookingsForAllUsers = async (query) => {
  try {

    const { bookingDate } = query;

    const meetingDate = new Date(bookingDate);
    
    const users = await User.find({ isDeleted: false, blocked: false }).limit(960);

    if (!users.length) {
      return { success: false, message: "No users found to create bookings for." };
    }

    const bookings = users.map(user => ({
      userId: user._id,
      //status: "pending",
      meetingDate: meetingDate  // getNextWednesdayNew()
    }));

    await Booking.insertMany(bookings);

    return {
      success: true,
    };
  } catch (error) {
    console.error("Error creating bookings:", error);
  }
};


// const createBooking = async (user, query) => {
//   try {
//     const userId = user._id;
//     const currentTime = moment().tz("Asia/Kolkata");

//     const { bookingDate } = query;

//     const meetingDate = new Date(bookingDate);

//     if (!user.location || !user.location.coordinates || user.location.coordinates.length === 0) {
//       return { message: "Please provide your location before making a booking." };
//     }

//     // Block booking between Tuesday 8 PM and Thursday 12 PM (IST)
//     const isTuesdayAfter8PM = currentTime.day() === 2 && currentTime.hour() >= 20; // After 8:00 PM on Tuesday
//     const isBeforeThursday12PM = currentTime.day() === 3 || (currentTime.day() === 4 && currentTime.hour() < 12); // Before 12:00 PM on Thursday

//     // Check if the current time is within the restricted time window (Tuesday 8:00 PM to Thursday 12:00 PM)
//     if (isTuesdayAfter8PM || isBeforeThursday12PM) {
//       return { message: "Booking is NOT allowed between Tuesday 8:00 PM and Thursday 12:00 PM (IST)." };
//     }

//     const nextWednesday = getNextWednesdayNew();  
//     const startOfDayNextWednesday = new Date(nextWednesday.setHours(0, 0, 0, 0));

//     const isAlreadyBooked = await Booking.findOne({
//       userId,
//       meetingDate: {
//         $gte: startOfDayNextWednesday,
//         $lt: new Date(startOfDayNextWednesday).setDate(startOfDayNextWednesday.getDate() + 1) // Check only the date, not time
//       }
//     });

//     if (isAlreadyBooked) 
//       return { message : "You have already placed a booking for upcoming Wednesday." };


//     await Booking.create({ userId, meetingDate });
    

//     return {
//       success: true,
//       message: "You have successfully placed your booking."
//     };

//   } catch (error) {
//     console.log(error);
//     return { success: false, message: "Something went wrong" };
//   }
// };



const createBooking = async (user, query) => {
  try {
    const userId = user._id;
    const currentTime = moment().tz("Asia/Kolkata");

    const { bookingDate } = query;

    const meetingDate = new Date(bookingDate);

    if (!user.location || !user.location.coordinates || user.location.coordinates.length === 0) {
      return { message: "Please provide your location before making a booking." };
    }

    // Block booking between Tuesday 8 PM and Thursday 12 PM (IST)
    const isTuesdayAfter8PM = currentTime.day() === 2 && currentTime.hour() >= 20; // After 8:00 PM on Tuesday
    const isBeforeThursday12AM = currentTime.day() === 3 || (currentTime.day() === 4 && currentTime.hour() < 0); // Before 12:00 PM on Thursday

    const nextWednesday = getNextWednesdayNew();  
    const startOfDayNextWednesday = new Date(nextWednesday.setHours(0, 0, 0, 0));
    const nextWeekWednesday = new Date(startOfDayNextWednesday);
    nextWeekWednesday.setDate(nextWeekWednesday.getDate() + 7); // Add 7 days for next week

    // Block booking for upcoming Wednesday during restricted time
    if ((isTuesdayAfter8PM || isBeforeThursday12AM) && 
        (meetingDate >= startOfDayNextWednesday && meetingDate < new Date(startOfDayNextWednesday).setDate(startOfDayNextWednesday.getDate() + 1))) {
      return { message: "Booking for upcoming Wednesday is NOT allowed between Tuesday 8:00 PM and Thursday 12:00 AM (IST)." };
    }

    const isAlreadyBooked = await Booking.findOne({
      userId,
      meetingDate: {
        $gte: startOfDayNextWednesday,
        $lt: new Date(startOfDayNextWednesday).setDate(startOfDayNextWednesday.getDate() + 1) // Check only the date, not time
      }
    });

    if (isAlreadyBooked) 
      return { message : "You have already placed a booking for upcoming Wednesday." };


    await Booking.create({ userId, meetingDate });
    

    return {
      success: true,
      message: "You have successfully placed your booking."
    };

  } catch (error) {
    console.log(error);
    return { success: false, message: "Something went wrong" };
  }
};


const getYourPendingBookings = async (user) => {

  try {
    const userId = user._id;

    const bookings = await Booking.find({ userId: userId, status: "pending" }).sort({ meetingDate: -1 });

    if (!bookings || bookings.length === 0) {
      return { message: "No pending bookings found." };
    }

    return {
      success: msg.success,
      data: bookings,
    };

  } catch (error) {
    return { success: false, message: "Something went wrong." };
  }

};

// const getYourAcceptedBookings = async (user) => {

//   try {
//     const userId = user._id;

//     const bookings = await Booking.find({ userId: userId, status: "accepted" }).sort({ meetingDate: -1 });

//     if (!bookings || bookings.length === 0) {
//       return { message: "No accepted bookings found." };
//     }

//     return {
//       success: msg.success,
//       data: bookings,
//     };

//   } catch (error) {
//     return { success: false, message: "Something went wrong." };
//   }

// };





const getYourAcceptedBookings = async (user) => {

  try {
    const userId = user._id;

    const bookings = await Booking.find({ userId: userId, status: "accepted" }).sort({ meetingDate: -1 });

    if (!bookings || bookings.length === 0) {
      return { message: "No accepted bookings found." };
    }

    let result = [];

    for (let booking of bookings) {
      if (booking.grouped) {

          // Step 3: Find the group the user is part of
          const group = await Group.findOne({
            users: userId,
            meetingConcluded : true,
            //meetingDate: { $gte: startOfDay, $lt: endOfDay },
          });

        if (group) {
          // Step 3: Find the assigned restaurant for the group
          const restaurantAssignment = await RestaurantAssignment.findOne({ groupId: group._id, status: "Accept" });

          if (restaurantAssignment) {
            // Step 4: Get restaurant details
            const restaurant = await admin_Restaurant.findById(restaurantAssignment.restaurantId);

            if (restaurant) {
              result.push({
                bookingId: booking._id,
                size : group.size,
                meetingDate: group.meetingDate,
                restaurantName: restaurant.restaurantName,
                restaurantLocation: restaurant.location,
              });
            }
          }
        }
      }
    }

    if(result.length === 0) {
      return { message: "No restaurant assignments found." };
    }

    return {
      message: "data fetched successfully",
      data:  result,
    };

  } catch (error) {
    console.log("===================", error.message)
    return { success: false, message: "Something went wrong." };
  }

};





const getYourRejectedBookings = async (user) => {

  try {
    const userId = user._id;

    const bookings = await Booking.find({ userId: userId, status: "declined" }).sort({ meetingDate: -1 });

    if (!bookings || bookings.length === 0) {
      return { message: "No rejected bookings found." };
    }

    return {
      success: msg.success,
      data: bookings,
    };

  } catch (error) {
    return { success: false, message: "Something went wrong." };
  }

};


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
  createBookingsForAllUsers,
  createBooking,
  getYourPendingBookings,
  getYourAcceptedBookings,
  getYourRejectedBookings,
  getAllBookingsWithGroupMemebers
};
