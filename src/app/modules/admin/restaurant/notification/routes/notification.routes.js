let express = require('express');
let router = express.Router();
let { wrapAsync } = require('../../../../../helpers/router.helper');

const {
    adminAuthenticate, 
    restaurantAuthenticate
} = require('../../../../../middleware/jwt.middleware');

const {
    getAllNotifications,
} = require("../controller/notification.controller");

router.get("/getAllNotifications", restaurantAuthenticate, wrapAsync(getAllNotifications));

module.exports = router;