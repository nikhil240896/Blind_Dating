const { msg } = require("../../../../../config/message");
const { Booking } = require("../model/booking.model");
const { Group } = require("../../../admin/restaurant/groupusers/model/groupusers.model");
const { isValid } = require("../../../../middleware/validator.middleware");
const { calculateDistance } = require("../../../../util/calculateDistance");
const { admin_Restaurant } = require("../../../admin/restaurant/login_restaurant/model/restaurant.model");

// const createBooking = async (body, user) => {

//   const userId = user._id;

//   const userLocation = user.location.coordinates;
//     const restaurantLocation = restaurant.location.coordinates;
//     const distance = calculateDistance(userLocation, restaurantLocation);

//     if (distance > 3) {
//       return { message: "You are too far away from the restaurant" };
//     }

//   const booking = new Booking({
//     userId,
//     status: 'pending',
//     bookingDate : body.bookingDate,
//   });

//   await booking.save();

//   // Find nearby restaurants (within 2km radius)
//   const nearbyRestaurants = await Restaurant.aggregate([
//     {
//       $geoNear: {
//         near: { type: 'Point', coordinates: userLocation },
//         distanceField: 'dist.calculated',
//         maxDistance: 2000,  // 2 km radius
//         spherical: true,
//       },
//     },
//   ]);

//   nearbyRestaurants.forEach(async (restaurant) => {
//     // Push notifications (you can use a real-time service like Socket.io or Firebase)
//     await Notification.create({
//       userId,
//       restaurantId: restaurant._id,
//       message: `New booking request from ${userId}.`,
//     });
//   });

//   return {
//     success: true,
//     data: nearbyRestaurants,
//   };
// };


// const createBooking = async (body, user) => {
//   try {
//     const userId = user._id;
//     const userLocation = user.location?.coordinates;

//     if (!userLocation || userLocation.length !== 2) {
//       return { success: false, message: "User location is missing or invalid" };
//     }

//     // Find nearby restaurants within 3 km
//     const nearbyRestaurants = await Restaurant.aggregate([
//       {
//         $geoNear: {
//           near: { type: "Point", coordinates: userLocation },
//           distanceField: "distance",
//           maxDistance: 3000, // 3 km radius
//           spherical: true,
//         },
//       },
//       { $sort: { distance: 1 } }, // Sort by nearest restaurant
//       { $limit: 1 }, // Pick the nearest restaurant
//     ]);

//     if (nearbyRestaurants.length === 0) {
//       return { success: false, message: "No restaurants found within 3 km" };
//     }

//     const nearestRestaurant = nearbyRestaurants[0];

//     // Calculate distance (extra validation)
//     const distance = calculateDistance(userLocation, nearestRestaurant.location.coordinates);
//     if (distance > 3) {
//       return { success: false, message: "You are too far from the restaurant" };
//     }

//     // Create a booking for the nearest restaurant
//     const booking = new Booking({
//       userId,
//       restaurantId: nearestRestaurant._id,
//       status: "pending",
//       bookingDate: body.bookingDate,
//     });

//     await booking.save();

//     // Send notification (if you have a notification system)
//     await Notification.create({
//       userId,
//       restaurantId: nearestRestaurant._id,
//       message: `New booking request from user ${userId}.`,
//     });

//     return {
//       success: true,
//       message: "Booking created successfully",
//       booking,
//     };
//   } catch (error) {
//     console.error("Error creating booking:", error);
//     return { success: false, message: "Something went wrong" };
//   }
// };


const createBooking = async (user) => {
  try {
    //console.log("Creating booking for user=================:", user);
    const userId = user._id;
    const userLocation = user.location?.coordinates;

    if (!userLocation || userLocation.length !== 2) {
      return { success: false, message: "User location is missing or invalid" };
    }

    // Find all restaurants within 2 km
    const nearbyRestaurants = await admin_Restaurant.aggregate([
      {
        $geoNear: {
          near: { type: "Point", coordinates: userLocation },
          distanceField: "distance",
          maxDistance: 2000, // 2 km radius
          spherical: true,
        },
      },
    ]);

    console.log("Nearby restaurants:============================", nearbyRestaurants);

    if (nearbyRestaurants.length === 0) {
      return { success: false, message: "No venue found within 2 km" };
    }

    // Create a booking for each nearby restaurant
    const bookings = await Promise.all(
      nearbyRestaurants.map(async (restaurant) => {
        return await Booking.create({
          userId,
          restaurantId: restaurant._id,
          status: "pending",
        });
      })
    );

    // Optional: Notify all restaurants (if you have a notification system)
    // await Promise.all(
    //   nearbyRestaurants.map(async (restaurant) => {
    //     await Notification.create({
    //       userId,
    //       restaurantId: restaurant._id,
    //       message: `New booking request from user ${userId}.`,
    //     });
    //   })
    // );

    return {
      success: msg.success,
      message: `Bookings created for ${bookings.length} restaurants`,
      //bookings,
    };
  } catch (error) {
    return { success: false, message: "Something went wrong" };
  }
};

const getLatestBooking = async (user) => {
  try {
    const latestBooking = await Booking.findOne({ userId: user._id, status: 'accepted', grouped: true }).sort({ createdAt: -1 }).populate('restaurantId', 'Name location GSTnumber');
  
    if (!latestBooking) throw new Error('No accepted grouped bookings found');
  
  
    return {
      success: msg.success,
      latestBooking: latestBooking,
    };
  } catch (error) {
    return { success: false, message: "Something went wrong" };
  }

}

const getAllBookingsWithGroupMemebers = async (user) => {
  try {
    const userId = user._id;
  
    const groups = await Group.find({ users : { $in : [userId] } }).populate('users', 'userName firstName lastName occupation gender hobbies');
  
    if(!groups || groups.length === 0) throw new Error('No booking group found');
  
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
  getLatestBooking, 
  getAllBookingsWithGroupMemebers
};
