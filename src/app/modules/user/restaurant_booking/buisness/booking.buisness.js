const { msg } = require("../../../../../config/message");
const { Booking } = require("../model/booking.model");
const { Group } = require("../../../admin/restaurant/groupusers/model/groupusers.model");
const { isValid } = require("../../../../middleware/validator.middleware");
const { calculateDistance } = require("../../../../util/calculateDistance");
const { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew } = require("../../../../util/getNextWednesday");
const { admin_Restaurant } = require("../../../admin/restaurant/login_restaurant/model/restaurant.model");


// const createBooking = async (user) => {
//   try {
//     //console.log("Creating booking for user=================:", user);
//     const userId = user._id;
//     const userLocation = user.location?.coordinates;

//     if (!userLocation || userLocation.length !== 2) {
//       return { success: false, message: "User location is missing or invalid" };
//     }

//     // Find all restaurants within 2 km
//     const nearbyRestaurants = await admin_Restaurant.aggregate([
//       {
//         $geoNear: {
//           near: { type: "Point", coordinates: userLocation },
//           distanceField: "distance",
//           maxDistance: 2000, // 2 km radius
//           spherical: true,
//         },
//       },
//     ]);

//     console.log("Nearby restaurants:============================", nearbyRestaurants);

//     if (nearbyRestaurants.length === 0) {
//       return { success: false, message: "No venue found within 2 km" };
//     }

//     // Create a booking for each nearby restaurant
//     const bookings = await Promise.all(
//       nearbyRestaurants.map(async (restaurant) => {
//         return await Booking.create({
//           userId,
//           restaurantId: restaurant._id,
//           status: "pending",
//         });
//       })
//     );

//     // Optional: Notify all restaurants (if you have a notification system)
//     // await Promise.all(
//     //   nearbyRestaurants.map(async (restaurant) => {
//     //     await Notification.create({
//     //       userId,
//     //       restaurantId: restaurant._id,
//     //       message: `New booking request from user ${userId}.`,
//     //     });
//     //   })
//     // );

//     return {
//       success: msg.success,
//       message: `Bookings created for ${bookings.length} restaurants`,
//       //bookings,
//     };
//   } catch (error) {
//     return { success: false, message: "Something went wrong" };
//   }
// };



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

    const groups = await Group.find({ users: { $in: [userId] } }).populate('users', 'userName firstName lastName occupation gender hobbies');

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
