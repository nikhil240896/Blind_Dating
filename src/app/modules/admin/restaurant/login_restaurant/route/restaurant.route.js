let express = require('express');
let router = express.Router();
let {wrapAsync} = require('../../../../../helpers/router.helper');

const {
    adminAuthenticate
} = require('../../../../../middleware/jwt.middleware');

const {
    createLoginId,
    getRestaurantName,
    updateRestaurantName,
    acceptBooking
} = require("../controller/restaurant.controller");

router.post("/createLoginId", adminAuthenticate, wrapAsync(createLoginId));
router.get("/getRestaurantName", adminAuthenticate, wrapAsync(getRestaurantName));
router.put("/updateRestaurantName", adminAuthenticate, wrapAsync(updateRestaurantName));
router.put("/acceptBooking/:id", adminAuthenticate, wrapAsync(acceptBooking));

module.exports = router;