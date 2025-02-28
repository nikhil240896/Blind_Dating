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
    deleteRestaurant,
    getPendingBookings,
    getAcceptedBookings,
    getRejectedBookings,
    updateBooking,
    updateConcludedMeetings,
    getMembersOfSingleGroup,
    getUniqueCities,
    getUniqueAreas,
    filterRestaurant,
    getGroupsByRestaurantId
} = require("../controller/restaurant.controller");

router.post("/createLoginId", adminAuthenticate, wrapAsync(createLoginId));
router.post('/loginRestaurant', wrapAsync(loginRestaurant)); // restaurantAuthenticate
router.get("/getRestaurantName", adminAuthenticate, wrapAsync(getRestaurantName));
router.patch("/updateRestaurantName/:id", adminAuthenticate, wrapAsync(updateRestaurantName));
router.delete("/deleteRestaurant/:id", adminAuthenticate, wrapAsync(deleteRestaurant));
router.get("/getPendingBookings", restaurantAuthenticate, wrapAsync(getPendingBookings));
router.get("/getAcceptedBookings", restaurantAuthenticate, wrapAsync(getAcceptedBookings));
router.get("/getRejectedBookings", restaurantAuthenticate, wrapAsync(getRejectedBookings));
router.patch("/updateBooking/:id", restaurantAuthenticate, wrapAsync(updateBooking));
router.patch("/updateConcludedMeetings/:id", restaurantAuthenticate, wrapAsync(updateConcludedMeetings));
router.get("/getMembersOfSingleGroup/:id", restaurantAuthenticate, wrapAsync(getMembersOfSingleGroup));
router.get("/getUniqueCities", adminAuthenticate, wrapAsync(getUniqueCities));
router.get("/getUniqueAreas", adminAuthenticate, wrapAsync(getUniqueAreas));
router.post('/filterRestaurant', adminAuthenticate, wrapAsync(filterRestaurant));
router.post('/getGroupsByRestaurantId/:id', adminAuthenticate, wrapAsync(getGroupsByRestaurantId));

module.exports = router;