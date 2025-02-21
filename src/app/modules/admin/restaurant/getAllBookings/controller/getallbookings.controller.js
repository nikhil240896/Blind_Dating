const { getGroupsWithRestaurantForAdmin, getSingleGroupUsersData } = require("../business/getallbookings.business");

exports.getGroupsWithRestaurantForAdmin = async (req) => await getGroupsWithRestaurantForAdmin(req.user, req.body);
exports.getSingleGroupUsersData = async (req) => await getSingleGroupUsersData(req.user, req.params);