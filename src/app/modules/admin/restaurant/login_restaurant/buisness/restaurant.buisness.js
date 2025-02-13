const { msg } = require("../../../../../../config/message");
const { admin_Restaurant } = require("../model/restaurant.model");
const bcrypt = require("bcryptjs");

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
    location:{
      type:"Point",
   coordinates:location.coordinates
    }
  });

  await newRestaurant.save();

  return {
    message: "Restaurant login created successfully",
    restaurant: newRestaurant,
  };
};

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

module.exports = {
  createLoginId,
  getRestaurantName,
  updateRestaurantName,
};
