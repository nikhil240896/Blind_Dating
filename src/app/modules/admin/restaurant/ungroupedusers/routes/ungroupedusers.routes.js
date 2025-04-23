let express = require('express');
let router = express.Router();
let {wrapAsync} = require('../../../../../helpers/router.helper'); // /helpers/router.helper

const { adminAuthenticate } = require('../../../../../middleware/jwt.middleware');

const {
    getUngroupedUsers,
    getGroupsWithRestaurantsNearUser,
    assignGroupToSingleUngroupedUser,
    getAllgroupsExtendedByAdmin,

    unassignedUsersGroupListing,
    unassignedUsersGroupData,
    assignGroupToUngroupedUsersGroupByAdmin,
    groupsCreatedByAdmin,
    getNearbyRestaurants,
    assignRestaurantToUngroupedUsersByAdmin,
    restaurantAssignedToGroupByAdmin
} = require("../controller/ungroupedusers.controller");

router.get("/getUngroupedUsers", adminAuthenticate, wrapAsync(getUngroupedUsers));
router.get("/getGroupsWithRestaurantsNearUser/:id", adminAuthenticate, wrapAsync(getGroupsWithRestaurantsNearUser));
router.get("/assignGroupToSingleUngroupedUser", adminAuthenticate, wrapAsync(assignGroupToSingleUngroupedUser));
router.get("/getAllgroupsExtendedByAdmin", adminAuthenticate, wrapAsync(getAllgroupsExtendedByAdmin));

router.get("/unassignedUsersGroupListing", adminAuthenticate, wrapAsync(unassignedUsersGroupListing));
router.get("/unassignedUsersGroupData/:id", adminAuthenticate, wrapAsync(unassignedUsersGroupData));
router.post("/assignGroupToUngroupedUsersGroupByAdmin/:id", adminAuthenticate, wrapAsync(assignGroupToUngroupedUsersGroupByAdmin));
router.get("/groupsCreatedByAdmin", adminAuthenticate, wrapAsync(groupsCreatedByAdmin));
router.get("/getNearbyRestaurants/:id", adminAuthenticate, wrapAsync(getNearbyRestaurants));
router.get("/assignRestaurantToUngroupedUsersByAdmin", adminAuthenticate, wrapAsync(assignRestaurantToUngroupedUsersByAdmin));
router.get("/restaurantAssignedToGroupByAdmin", adminAuthenticate, wrapAsync(restaurantAssignedToGroupByAdmin));

module.exports = router;