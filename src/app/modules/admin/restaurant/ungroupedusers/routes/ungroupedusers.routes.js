let express = require('express');
let router = express.Router();
let {wrapAsync} = require('../../../../../helpers/router.helper'); // /helpers/router.helper

const { adminAuthenticate } = require('../../../../../middleware/jwt.middleware');

const {
    getUngroupedUsers,
    assignGroupToSingleUngroupedUser,
    getAllGroupsOfCurrentWeek,
} = require("../controller/ungroupedusers.controller");

router.get("/getUngroupedUsers", adminAuthenticate, wrapAsync(getUngroupedUsers));
router.get("/assignGroupToSingleUngroupedUser", adminAuthenticate, wrapAsync(assignGroupToSingleUngroupedUser));
router.get("/getAllGroupsOfCurrentWeek", adminAuthenticate, wrapAsync(getAllGroupsOfCurrentWeek));

module.exports = router;