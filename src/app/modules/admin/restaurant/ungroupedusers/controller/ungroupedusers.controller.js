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
} = require("../business/ungroupedusers.business");


exports.getUngroupedUsers = async (req) => await getUngroupedUsers(req.user, req.query);
exports.getGroupsWithRestaurantsNearUser = async (req) => await getGroupsWithRestaurantsNearUser(req.user, req.params);
exports.assignGroupToSingleUngroupedUser = async (req) => await assignGroupToSingleUngroupedUser(req.user, req.query);
exports.getAllgroupsExtendedByAdmin = async (req) => await getAllgroupsExtendedByAdmin(req.user);

exports.unassignedUsersGroupListing = async (req) => await unassignedUsersGroupListing(req.user);
exports.unassignedUsersGroupData = async (req) => await unassignedUsersGroupData(req.params);
exports.assignGroupToUngroupedUsersGroupByAdmin = async (req) => await assignGroupToUngroupedUsersGroupByAdmin(req.user, req.body, req.params);
exports.groupsCreatedByAdmin = async (req) => await groupsCreatedByAdmin(req.user);
exports.getNearbyRestaurants = async (req) => await getNearbyRestaurants(req.user, req.params);
exports.assignRestaurantToUngroupedUsersByAdmin = async (req) => await assignRestaurantToUngroupedUsersByAdmin(req.user, req.query);
exports.restaurantAssignedToGroupByAdmin = async (req) => await restaurantAssignedToGroupByAdmin(req.user);