const { Booking } = require("../../../../user/restaurant_booking/model/booking.model");
const { Group } = require("../../groupusers/model/groupusers.model")
const { msg } = require("../../../../../../config/message");

const getUngroupedUsers = async (user) => {

    const ungroupedUsers = await Booking.find({ status: "pending", grouped: false }).populate("userId").sort({ createdAt: -1 });

    if (!ungroupedUsers || ungroupedUsers.length === 0) {
        return { message: "No ungrouped users found." }
    }

    return {
        message: msg.success,
        data: ungroupedUsers
    }

};

const assignGroupToSingleUngroupedUser = async (user, query) => {
    const userId = query.userId;
    const groupId = query.groupId;

    const getGroup = await Group.findById(groupId);

    if (getGroup.users.length === 8) {
        return { message: "You can't add any member to this group as the group is full." };
    }

    if (getGroup.users.length < 8) {
        getGroup.users.push(userId);
        getGroup.size += 1;

        const findBookedUser = await Booking.findOne({userId : userId });

        findBookedUser.grouped = true;
        findBookedUser.status = "accepted";
        findBookedUser.bookingDate = getGroup.meetingDate;

        const findBookedUserPromise = findBookedUser.save();
        const getGroupPromise =  getGroup.save();

        await Promise.all([findBookedUserPromise, getGroupPromise]);

    }

    return {
        message: msg.success,
    }
}

const getAllGroupsOfCurrentWeek = async (user) => {

    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay())); // Start of the week (Sunday)
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6); // End of the week (Saturday)
    endOfWeek.setHours(23, 59, 59, 999);

    const groups = await Group.find({
        meetingDate: { $gte: startOfWeek, $lte: endOfWeek },
    });

    if (!groups) {
        return { message: "No Group found" };
    }

    return {
        message: msg.success,
        data: groups
    }
}

module.exports = {
    getUngroupedUsers,
    assignGroupToSingleUngroupedUser,
    getAllGroupsOfCurrentWeek,
};