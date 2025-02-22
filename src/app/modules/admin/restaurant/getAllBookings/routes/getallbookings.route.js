let express = require('express');
let router = express.Router();
let {wrapAsync} = require('../../../../../helpers/router.helper'); // /helpers/router.helper

const { adminAuthenticate } = require('../../../../../middleware/jwt.middleware');

const {
    getGroupsWithRestaurantForAdmin,
    getSingleGroupUsersData,
} = require("../controller/getallbookings.controller");

router.post("/getAcceptPendingRejectedBookings", adminAuthenticate, wrapAsync(getGroupsWithRestaurantForAdmin));
router.get("/getSingleGroupUsersData/:id", adminAuthenticate, wrapAsync(getSingleGroupUsersData));

module.exports = router;