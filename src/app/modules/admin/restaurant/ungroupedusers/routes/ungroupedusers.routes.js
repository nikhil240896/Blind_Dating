let express = require('express');
let router = express.Router();
let {wrapAsync} = require('../../../../../helpers/router.helper'); // /helpers/router.helper

const { adminAuthenticate } = require('../../../../../middleware/jwt.middleware');

const {
    getUngroupedUsers,
    assignGroupToSingleUngroupedUser,
    getGroupsWithRestaurantsNearUser,

    unassignedUsersGroupListing,
    assignGroupToUngroupedUsersGroupByAdmin,
    groupsCreatedByAdmin,
    assignRestaurantToUngroupedUsersByAdmin,
    restaurantAssignedToGroupByAdmin
} = require("../controller/ungroupedusers.controller");

router.get("/getUngroupedUsers", adminAuthenticate, wrapAsync(getUngroupedUsers));
router.get("/assignGroupToSingleUngroupedUser", adminAuthenticate, wrapAsync(assignGroupToSingleUngroupedUser));
router.get("/getGroupsWithRestaurantsNearUser/:id", adminAuthenticate, wrapAsync(getGroupsWithRestaurantsNearUser));

router.get("/unassignedUsersGroupListing", adminAuthenticate, wrapAsync(unassignedUsersGroupListing));
router.post("/assignGroupToUngroupedUsersGroupByAdmin", adminAuthenticate, wrapAsync(assignGroupToUngroupedUsersGroupByAdmin));

router.get("/groupsCreatedByAdmin", adminAuthenticate, wrapAsync(groupsCreatedByAdmin));
router.get("/assignRestaurantToUngroupedUsersByAdmin", adminAuthenticate, wrapAsync(assignRestaurantToUngroupedUsersByAdmin));
router.get("/restaurantAssignedToGroupByAdmin", adminAuthenticate, wrapAsync(restaurantAssignedToGroupByAdmin));

module.exports = router;