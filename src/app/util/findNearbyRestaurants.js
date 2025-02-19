const { admin_Restaurant } = require('../modules/admin/restaurant/login_restaurant/model/restaurant.model');

const findNearbyRestaurants = async (location, radiusKm) => {
    // Query restaurants based on geolocation (assuming you store lat/lng in DB)
    return await admin_Restaurant.find({
        location: {
            $geoWithin: { $centerSphere: [[location.longitude, location.latitude], radiusKm / 6378.1] }
        }
    });
};

const normalizeHobbies = (hobbies) => {

    if (Array.isArray(hobbies)) {
        return hobbies.map(hobby => hobby.toLowerCase().trim());
    }

    if (typeof hobbies === 'string') {
        return hobbies
            .toLowerCase() 
            .split('&')   
            .map(hobby => hobby.trim()); 
    }

    return [];
};

module.exports = { findNearbyRestaurants, normalizeHobbies };