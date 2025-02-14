const { msg } = require("../../../../../../config/message");
const { Booking } = require("../model/booking.model");
const {isValid}= require("../../../../../middleware/validator.middleware");

const createBooking = async (body, user) => {

  const userId = user._id;

  const booking = new Booking({
    userId,
    status: 'pending',
    bookingDate,
  });

  await booking.save();

  // Find nearby restaurants (within 2km radius)
  const nearbyRestaurants = await Restaurant.aggregate([
    {
      $geoNear: {
        near: { type: 'Point', coordinates: userLocation },
        distanceField: 'dist.calculated',
        maxDistance: 2000,  // 2 km radius
        spherical: true,
      },
    },
  ]);

  nearbyRestaurants.forEach(async (restaurant) => {
    // Push notifications (you can use a real-time service like Socket.io or Firebase)
    await Notification.create({
      userId,
      restaurantId: restaurant._id,
      message: `New booking request from ${userId}.`,
    });
  });

  return {
    success: true,
    data: nearbyRestaurants,
  };
};


module.exports = {
  createBooking,
};
