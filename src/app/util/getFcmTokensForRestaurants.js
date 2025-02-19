const {
  admin_Restaurant,
} = require("../modules/admin/restaurant/login_restaurant/model/restaurant.model");

const getFcmTokensForRestaurants = async (restaurantIds) => {
  try {
    // Fetch restaurants with FCM tokens
    const restaurants = await admin_Restaurant
      .find({ _id: { $in: restaurantIds } })
      .select("restaurantFcmToken");

    // Extract all FCM tokens (including duplicates)
    return restaurants
      .map((r) => r.restaurantFcmToken)
      .filter((token) => token); // Remove empty tokens
  } catch (error) {
    console.error("Error fetching FCM tokens:", error.message);
    return [];
  }
};

module.exports = { getFcmTokensForRestaurants }