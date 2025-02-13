const { TableBooking } = require("../model/tablebooking.model");
const { admin_Restaurant } = require("../../../restaurant/login_restaurant/model/restaurant.model");
const { User } = require("");

const createTableBooking = async (req, res) => {
  const {
    userId,
    restaurantId,
    numberOfPeople,
    date,
    time,
    specialRequest,
    userLocation,
  } = req.body;

  if (!userId || !restaurantId || !numberOfPeople || !date || !time) {
    return res.status(400).json({
      message:
        "All fields (userId, restaurantId, numberOfPeople, date, time) are required.",
    });
  }

  if (
    !userLocation ||
    !userLocation.coordinates ||
    userLocation.coordinates.length !== 2
  ) {
    return res.status(400).json({
      message:
        "Invalid user location format. It should be [longitude, latitude].",
    });
  }

  const restaurant = await admin_Restaurant.findById(restaurantId);

  if (!restaurant) {
    return res.status(404).json({ message: "Restaurant not found." });
  }

  const userCoordinates = userLocation.coordinates;
  const restaurantCoordinates = restaurant.location.coordinates;

  const distance = calculateDistance(userCoordinates, restaurantCoordinates);

  if (distance > 2) {
    return res.status(400).json({
      message: "The restaurant is more than 2 km away from your location.",
    });
  }

  const newBooking = new TableBooking({
    userId: userId,
    restaurantId: restaurantId,
    numberOfPeople: numberOfPeople,
    date: date,
    time: time,
    specialRequest: specialRequest || null,
  });

  await newBooking.save();

  return res.status(201).json({
    message: "Table booked successfully.",
    booking: newBooking,
  });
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
