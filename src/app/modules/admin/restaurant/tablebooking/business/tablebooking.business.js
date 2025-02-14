const { TableBooking } = require("../model/tablebooking.model");
const { admin_Restaurant } = require("../../../restaurant/login_restaurant/model/restaurant.model");
const { User } = require("../../../../user/Registration/models/user.model");

// const createTableBooking = async (body, user) => {
//   const { restaurantId, tableId, bookingDate, bookingTime } = body;

//   const restaurant = await admin_Restaurant.findOne({
//     _id: restaurantId,
//   });
  
//   if (!restaurant) {
//     return {
//       message: "Restaurant not found",
//     };
//   }

//   const userLocation = user.location.coordinates;
//   const restaurantLocation = restaurant.location.coordinates;
//   const distance = calculateDistance(userLocation, restaurantLocation);

//   if (distance > 3) {
//     return {
//       message: "You are too far away from the restaurant",
//     };
//   }

//   const newTableBooking = new TableBooking({
//     userId: user._id,
//     restaurantId,
//     tableId,
//     bookingDate,
//     bookingTime,
//   });
// };


const createTableBooking = async (body, user) => {
  try {
    const { restaurantId, bookingDate, bookingTime } = body;

    const restaurant = await admin_Restaurant.findById(restaurantId);
    if (!restaurant) {
      return { message: "Restaurant not found" };
    }

    const userLocation = user.location.coordinates;
    const restaurantLocation = restaurant.location.coordinates;
    const distance = calculateDistance(userLocation, restaurantLocation);

    if (distance > 3) {
      return { message: "You are too far away from the restaurant" };
    }

    let existingBookings = await TableBooking.find({
      restaurantId,
      date: bookingDate,
      time: bookingTime,
    }).populate("userId");

    let maleCount = existingBookings.filter(b => b.userId.gender === "male").length;
    let femaleCount = existingBookings.filter(b => b.userId.gender === "female").length;

    if ((user.gender === "male" && maleCount >= 3) || (user.gender === "female" && femaleCount >= 3)) {
      return { message: "Gender balance already reached on this table" };
    }

    if (existingBookings.length > 0) {
      let firstUser = existingBookings[0].userId;
      let ageDiff = Math.abs(user.age - firstUser.age);
      if (ageDiff > 2) {
        return { message: "Your age does not match the criteria" };
      }

      let hobbyMatch = user.hobbies.some(hobby => firstUser.hobbies.includes(hobby));
      if (!hobbyMatch) {
        return { message: "You must have at least one hobby in common" };
      }
    }

    const newBooking = new TableBooking({
      userId: user._id,
      restaurantId,
      numberOfPeople: 6 - (existingBookings.length + 1),
      date: bookingDate,
      time: bookingTime,
      status: "pending",
    });

    await newBooking.save();
    return { message: "Table booked successfully", booking: newBooking };
  } catch (error) {
    console.error(error);
    return { message: "Error creating booking" };
  }
};



const calculateDistance = (userLocation, restaurantLocation) => {
  const [userLongitude, userLatitude] = userLocation;
  const [restaurantLongitude, restaurantLatitude] = restaurantLocation;

  const R = 6371;
  const dLat = (restaurantLatitude - userLatitude) * (Math.PI / 180);
  const dLon = (restaurantLongitude - userLongitude) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(userLatitude * (Math.PI / 180)) *
      Math.cos(restaurantLatitude * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const distance = R * c;
  return distance;
};

module.exports = { createTableBooking };
