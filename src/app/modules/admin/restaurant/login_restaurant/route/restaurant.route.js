let express = require('express');
let router = express.Router();
let {wrapAsync} = require('../../../../../helpers/router.helper');

const {
    adminAuthenticate, 
    restaurantAuthenticate
} = require('../../../../../middleware/jwt.middleware');

const {
    createLoginId,
    loginRestaurant,
    getRestaurantName,
    updateRestaurantName,
    getPendingBookings,
    getAcceptedBookings,
    acceptBooking
} = require("../controller/restaurant.controller");

router.post("/createLoginId", adminAuthenticate, wrapAsync(createLoginId));
router.post('/loginRestaurant', wrapAsync(loginRestaurant)); // restaurantAuthenticate
router.get("/getRestaurantName", adminAuthenticate, wrapAsync(getRestaurantName));
router.put("/updateRestaurantName", adminAuthenticate, wrapAsync(updateRestaurantName));
router.get("/getPendingBookings", restaurantAuthenticate, wrapAsync(getPendingBookings));
router.get("/getAcceptedBookings", restaurantAuthenticate, wrapAsync(getAcceptedBookings));
router.get("/acceptBooking/:id", restaurantAuthenticate, wrapAsync(acceptBooking));

module.exports = router;