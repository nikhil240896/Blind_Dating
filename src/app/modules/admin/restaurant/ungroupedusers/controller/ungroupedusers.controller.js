const { 
    getUngroupedUsers, 
    assignGroupToSingleUngroupedUser,
    getAllGroupsOfCurrentWeek 
} = require("../business/ungroupedusers.business");


exports.getUngroupedUsers = async (req) => await getUngroupedUsers(req.user);
exports.assignGroupToSingleUngroupedUser = async (req) => await assignGroupToSingleUngroupedUser(req.user, req.query);
exports.getAllGroupsOfCurrentWeek = async (req) => await getAllGroupsOfCurrentWeek(req.user);