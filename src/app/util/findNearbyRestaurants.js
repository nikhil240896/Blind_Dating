const { admin_Restaurant } = require('../modules/admin/restaurant/login_restaurant/model/restaurant.model');

const findNearbyRestaurants = async (location, radiusKm) => {
    // Query restaurants based on geolocation (assuming you store lat/lng in DB)
    return await admin_Restaurant.find({
        location: {
            $geoWithin: { $centerSphere: [[location.longitude, location.latitude], radiusKm / 6378.1] }
        }
    });
};

module.exports = { findNearbyRestaurants };