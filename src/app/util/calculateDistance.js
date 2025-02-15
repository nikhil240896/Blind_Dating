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


module.exports = { calculateDistance };