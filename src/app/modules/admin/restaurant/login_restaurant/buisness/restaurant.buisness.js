const { msg } = require("../../../../../../config/message");
const { admin_Restaurant } = require("../model/restaurant.model");
const { Group } = require("../../groupusers/model/groupusers.model")
const { Booking } = require("../../../../user/restaurant_booking/model/booking.model");
const { RestaurantAssignment } = require("../../restaurantAssignment/model/restaurantAssignment.model");
const bcrypt = require("bcryptjs");
const { request } = require("express");
const { generateAuthToken } = require("../../../../../util/generate.token");
const { getFcmTokensForRestaurants } = require("../../../../../util/getFcmTokensForRestaurants");
const { sendFirebaseNotification } = require("../../../../../util/sendFirebaseNotification");

const createLoginId = async (Body, user) => {
  const { restaurantName, location, gstNumber, username, password } = Body;

  if (!restaurantName || !location || !gstNumber || !username || !password) {
    throw new Error(
      "All fields are required (restaurantName, location, gstNumber, username, password)."
    );
  }

  if (!location.type || location.type !== "Point" || !Array.isArray(location.coordinates) || location.coordinates.length !== 2) {
    throw new Error("Invalid location format. Location should be in the format { type: 'Point', coordinates: [longitude, latitude] }.");
  }


  const existingRestaurant = await admin_Restaurant.findOne({
    GSTnumber: gstNumber,
  });
  if (existingRestaurant) {
    throw new Error("A restaurant with this GSTnumber already exists.");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newRestaurant = new admin_Restaurant({
    userId: user._id,
    Name: restaurantName,
    GSTnumber: gstNumber,
    id: username,
    password: hashedPassword,
    location: {
      type: "Point",
      coordinates: location.coordinates
    }
  });

  await newRestaurant.save();

  return {
    message: "Restaurant login created successfully",
    restaurant: newRestaurant,
  };
};

const loginRestaurant = async (body) => {
  const { username, password } = body;

  if (!username || !password) {
    throw new Error("Both username and password are required.");
  }

  const restaurant = await admin_Restaurant.findOne({ Name: username });

  if (!restaurant) {
    throw new Error("Invalid username or password.");
  }

  const verifyPassword = await bcrypt.compare(password, restaurant.password);

  if (!verifyPassword) {
    throw new Error("Invalid username or password.");
  }

  return {
    message: msg.success,
    token: await generateAuthToken(restaurant),
  }
}

const getRestaurantName = async (user) => {
  const restaurants = await admin_Restaurant.find({});
  if (!restaurants || restaurants.length === 0) {
    throw new Error("No restaurants found.");
  }

  return restaurants;
};

const updateRestaurantName = async (body) => {
  const { restaurantName, location, GSTnumber, newPassword } = body;

  console.log("Updating restaurant with GST number:", GSTnumber);
  const restaurant = await admin_Restaurant.findOne({ GSTnumber: GSTnumber });

  if (!restaurant) {
    throw new Error("Restaurant not found for this user.");
  }

  if (restaurantName) {
    restaurant.Name = restaurantName;
  }

  if (location) {
    restaurant.location = location;
  }

  if (GSTnumber) {
    restaurant.GSTnumber = GSTnumber;
  }
  if (newPassword) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    restaurant.password = hashedPassword;
  }

  await restaurant.save();

  return {
    message: "Restaurant details updated successfully",
    restaurant: restaurant,
  };
};



// Coded by Nikhil

const getPendingBookings = async (user) => {

  const pendingBookings = await RestaurantAssignment.find({ restaurantId: user._id, status: "Pending" });

  if (!pendingBookings || pendingBookings.length === 0) {
    return { message: "No pending bookings found." }
  }

  return {
    message: msg.success,
    data: pendingBookings,
  }
}


// const acceptBooking = async (params, body) => {

//     const booking = await RestaurantAssignment.findById(params.id);

//     if (!booking) {
//       throw new Error('Booking not found');
//     }

//     // Mark the current booking as accepted
//     booking.status = 'accepted';
//     booking.restaurantId = booking.restaurantId;
//     await booking.save();

//     // Automatically decline all other pending bookings for this user at other restaurants
//     await Booking.deleteMany(
//       { userId: booking.userId, status: 'pending', restaurantId: { $ne: booking.restaurantId } },
//       { status: 'declined' }
//     );

//     // Update the restaurant to show it has accepted the booking
//     const restaurant = await admin_Restaurant.findById(booking.restaurantId);
//     restaurant.acceptedBooking = true;
//     restaurant.available = false; // No longer available to accept new bookings
//     await restaurant.save();

//     // Notify the user about the accepted booking
//     // await Notification.create({
//     //   userId: booking.userId,
//     //   restaurantId: booking.restaurantId,
//     //   message: 'Your booking has been accepted.',
//     // });

//     return {
//       message: msg.success,
//       restaurant: restaurant,
//     };
// };


const getAcceptedBookings = async (user) => {

  const acceptedBookings = await RestaurantAssignment.find({ restaurantId: user._id, status: "Accept" });

  if (!acceptedBookings || acceptedBookings.length === 0) {
    return res.status(404).json({ message: "No accepted bookings found" });
  }

  return {
    message: msg.success,
    data: acceptedBookings
  }

}






const sendGroupNotifications = async () => {
  try {
    // Fetch all groups that need notifications
    const groups = await Group.find({ groupAcceptedByRestaurant: false }).select("restaurantId");
    if (!groups.length) {
      return { message: "No groups found for notification." }
    }

    // Extract all restaurant IDs (including duplicates)
    const restaurantIds = groups.map(group => group.restaurantId);

    // Fetch FCM tokens for these restaurant IDs
    const fcmTokens = await getFcmTokensForRestaurants(restaurantIds);

    const title = "New Group Assigned";
    const body = "Your restaurant has been assigned a new group. Please review.";

    // Send notifications
    await sendFirebaseNotification(fcmTokens, title, body);
  } catch (error) {
    console.error("Error in sendGroupNotifications:", error.message);
    return {
      message: "An error occurred while sending notification.",
    }
  }
};

module.exports = {
  createLoginId,
  loginRestaurant,
  getRestaurantName,
  updateRestaurantName,
  getPendingBookings,
  getAcceptedBookings,
  acceptBooking,
  sendGroupNotifications
};
