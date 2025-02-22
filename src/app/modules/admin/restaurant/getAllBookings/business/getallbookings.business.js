const { RestaurantAssignment } = require("../../restaurantAssignment/model/restaurantAssignment.model");
const { Group } = require("../../groupusers/model/groupusers.model");
const { msg } = require("../../../../../../config/message");

const getGroupsWithRestaurantForAdmin = async (user, body) => {

    const getGroups = await RestaurantAssignment.find({ status: body.status }).sort({ meetingDate: -1 }).populate("restaurantId");

    if (!getGroups || getGroups.length === 0) {
        return { message: "No data found. " }
    }

    return {
        message: msg.success,
        data: getGroups
    }
};

const getSingleGroupUsersData = async (user, params) => {

    const getSingleGroupUsers = await Group.findById(params.id).populate("users");

    if (!getSingleGroupUsers) {
        return { message: "No data found. " }
    }

    return {
        message: msg.success,
        data: getSingleGroupUsers
    }

}

module.exports = {
    getGroupsWithRestaurantForAdmin,
    getSingleGroupUsersData
};