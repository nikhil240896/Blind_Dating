const { Booking } = require("../../../../user/restaurant_booking/model/booking.model");
const { User } = require("../../../../user/Registration/models/user.model");
const { admin_Restaurant } = require("../../../../admin/restaurant/login_restaurant/model/restaurant.model");
const { UngroupedUsersGroup } = require("../../../../admin/restaurant/ungroupedUsersGroup/model/ungroupedUsersGroup.model");
const { RestaurantAssignment } = require("../../restaurantAssignment/model/restaurantAssignment.model");
const { Group } = require("../../groupusers/model/groupusers.model")
const { msg } = require("../../../../../../config/message");
const { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew } = require("../../../../../util/getNextWednesday");


const getUngroupedUsers = async (user, query) => {

    const { startDate, endDate } = query;

    const filter = {};
    filter.status = "pending";
    filter.grouped = false;
    filter.temporaryGrouped = false;

    if (startDate || endDate) {
        const start = startDate ? new Date(startDate) : new Date(0);

        let end;

        if (endDate) {
            end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
        } else {
            end = new Date(start);
            end.setHours(23, 59, 59, 999);
        }

        start.setHours(0, 0, 0, 0);

        filter.createdAt = {
            $gte: start,
            $lte: end
        };
    }

    const ungroupedUsers = await Booking.find(filter)
        .populate("userId")
        .sort({ createdAt: -1 });

    if (!ungroupedUsers || ungroupedUsers.length === 0) {
        return { message: "No ungrouped users found." };
    }

    return {
        message: msg.success,
        data: ungroupedUsers,
        count: ungroupedUsers.length
    };
};


const getGroupsWithRestaurantsNearUser = async (user, params) => {

    try {
        const userId = params.id;

        // Step 1: Get user location
        const findUser = await User.findById(userId);

        if (!findUser) {
            return { message: 'User not found' };
        }

        // Get the user's location (coordinates)
        const userLocation = findUser.location.coordinates;

        const currentDate = new Date();
        const startOfWeek = new Date(currentDate.setDate(currentDate.getDate() - currentDate.getDay())); // Sunday
        startOfWeek.setHours(0, 0, 0, 0);

        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        endOfWeek.setHours(23, 59, 59, 999);

        // Step 3: Search for restaurants within the given radius
        const radii = [3, 5, 7]; // in km
        let foundRestaurants = [];
        let radiusIndex = 0;

        while (radiusIndex < radii.length) {
            const radius = radii[radiusIndex];

            // Step 4: Find restaurants within the radius
            const restaurants = await admin_Restaurant.find({
                location: {
                    $nearSphere: {
                        $geometry: {
                            type: "Point",
                            coordinates: userLocation
                        },
                        $maxDistance: radius * 1000
                    }
                },
                available: true,
                isDelete: false
            });

            if (restaurants.length > 0) {
                foundRestaurants = restaurants;
                break;
            }

            // Move to next radius
            radiusIndex++;
        }

        if (foundRestaurants.length === 0) {
            return { message: 'No restaurants found within 7 km' };
        }

        // Step 5: Find all group assignments with the found restaurants
        const restaurantIds = foundRestaurants.map(restaurant => restaurant._id);

        const restaurantAssignments = await RestaurantAssignment.find({
            restaurantId: { $in: restaurantIds },
            status: { $ne: "Reject" },
            groupSize: { $ne: 8 },
            //meetingDate: { $gte: startOfWeek, $lte: endOfWeek }, // Only consider groups within the current week
        })
            .populate('restaurantId');

        return {
            message: msg.success,
            data: restaurantAssignments,
        }

    } catch (error) {
        console.error(error);
        return {
            message: 'An error occurred while fetching groups',
            error: error.message
        };
    }

}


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
        getGroup.groupExtendedByAdmin = true;

        await getGroup.save();

        const findBookedUser = await Booking.findOne({ userId: userId });

        findBookedUser.grouped = true;
        findBookedUser.bookingDate = getGroup.meetingDate;

        await findBookedUser.save();

        const currentDate = new Date();
        const currentDay = currentDate.getDay(); // Get current day of the week (0 = Sunday, 1 = Monday, etc.)
        const diffToMonday = currentDay === 0 ? 6 : currentDay - 1; // If Sunday, we need to subtract 6 days
        const startOfWeek = new Date(currentDate.setDate(currentDate.getDate() - diffToMonday));
        startOfWeek.setHours(0, 0, 0, 0); // Set time to the start of the day (00:00:00)

        await RestaurantAssignment.updateMany(
            {
                groupId: groupId,
                meetingDate: { $gte: startOfWeek }  // Filter by meetingDate being this week's date or later
            },
            {
                $set: {
                    groupSize: getGroup.size,  // Update groupSize
                }
            }
        );

    }

    return {
        message: msg.success,
    }
}


const getAllgroupsExtendedByAdmin = async (user) => {

    const meetingDate = getNextWednesdayNew();

    const startOfDay = new Date(meetingDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(meetingDate);
    endOfDay.setHours(23, 59, 59, 999);

    const data = await Group.find({ groupExtendedByAdmin: true, meetingDate: { $gte: startOfDay, $lte: endOfDay } });

    if (!data || data.length === 0) {
        return { message: "No data found." }
    }

    return {
        message: msg.success,
        data: data
    }

}


const unassignedUsersGroupListing = async (user, params) => {

    const meetingDate = getNextWednesdayNew();

    const startOfDay = new Date(meetingDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(meetingDate);
    endOfDay.setHours(23, 59, 59, 999);

    const data = await UngroupedUsersGroup.find({ groupAssigned: false, meetingDate: { $gte: startOfDay, $lte: endOfDay } });

    if (!data || data.length === 0) {
        return { message: "No data found." }
    }

    return {
        message: msg.success,
        data: data
    }
}


const unassignedUsersGroupData = async (params) => {

    const id = params.id;

    const data = await UngroupedUsersGroup.findById(id).populate("users");

    return {
        message: msg.success,
        data
    }
}


const assignGroupToUngroupedUsersGroupByAdmin = async (user, body, params) => {

    const id = params.id;
    const { userIds } = body;

    if (!Array.isArray(userIds) || userIds.length === 0 || userIds.length > 8) {
        return { message: "User IDs must be an array with 1 to 8 members." };
    }

    const meetingDate = getNextWednesdayNew();

    // Set meetingDate range from 00:00:00 to 23:59:59
    const startOfDay = new Date(meetingDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(meetingDate);
    endOfDay.setHours(23, 59, 59, 999);

    if (userIds.size < 6) {
        return { message: "At least 6 group members are required to create a group." };
    }

    const group = new Group({
        users: userIds,
        size: userIds.length,
        meetingDate: meetingDate,
        groupCreatedBy: "Admin",
        grouped: true
    });

    await group.save(); // { validateBeforeSave: false }

    await UngroupedUsersGroup.findByIdAndUpdate(id, { groupAssigned: true }, { runValidators: false });

    // Update bookings
    await Booking.updateMany(
        { userId: { $in: userIds }, meetingDate: { $gte: startOfDay, $lte: endOfDay } },
        { $set: { grouped: true } }
    );

    return {
        message: msg.success,
    }

}

const groupsCreatedByAdmin = async (user) => {

    const groups = await Group.find({ groupCreatedBy: "Admin", restaurantAssigned: false }).sort({ createdAt: -1 });

    if (!groups || groups.length === 0) {
        return { message: "No Groups found." };
    }

    return {
        message: msg.success,
        data: groups
    }

}

const getNearbyRestaurants = async (user, params) => {

    const { id : userId } = params;

    const findUser = await User.findById(userId);

    if (!findUser) {
        return { message: "User not found" };
    }

    if (!findUser.location || !findUser.location.coordinates || findUser.location.coordinates.length !== 2) {
        return { message: "User location data is not available" };
    }

    const userCoordinates = findUser.location.coordinates;
    const userRadius = 3 * 1000;

    const restaurantsWithin3km = await admin_Restaurant.find({
        location: {
            $near: {
                $geometry: { type: "Point", coordinates: userCoordinates },
                $maxDistance: userRadius,
            },
        },
        isDelete: false,
        available: true,
    });

    if (restaurantsWithin3km.length > 0) {
        return {
            message: msg.success,
            data: restaurantsWithin3km
        }
    }

    const userRadius5km = 5 * 1000;

    const restaurantsWithin5km = await admin_Restaurant.find({
        location: {
            $near: {
                $geometry: { type: "Point", coordinates: userCoordinates },
                $maxDistance: userRadius5km,
            },
        },
        isDelete: false,
        available: true,
    });

    if (restaurantsWithin5km.length > 0) {
        return {
            message: msg.success,
            data: restaurantsWithin5km
        }
      }

}

const assignRestaurantToUngroupedUsersByAdmin = async (user, query) => {

    const { groupId, restaurantId, groupSize, meetingDate } = query;

    //const meetingDate = getNextWednesdayNew();

    const startOfDay = new Date(meetingDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(meetingDate);
    endOfDay.setHours(23, 59, 59, 999);

    const currentDate = new Date();
    
    // Check if the current date is greater than the meetingDate
    if (currentDate > startOfDay) {
        return { message: "The current date is greater than the meeting date. Restaurant assignment cannot be made." };
    }

    const isGroupAlredayAssigned = await RestaurantAssignment.findOne({ groupId: groupId });

    if (isGroupAlredayAssigned) {
        return { message: "This group has already been assigned to a restaurant." };
    }

    await RestaurantAssignment.create({
        groupId,
        restaurantId,
        groupSize,
        meetingDate,
        restaurantAssignedBy: "Admin"
    });

    await Group.findByIdAndUpdate(groupId, { restaurantAssigned: true }, { runValidators: false });

    // const group = await Group.findById(groupId);
    // if (!group || !group.users.length) {
    //     return { message: "Group not found or has no users." };
    // }

    // await Booking.updateMany(
    //     { userId: { $in: group.users } , grouped: true },
    //     { $set: { grouped: true } }
    // );

    return {
        message: msg.success,
    }
}

const restaurantAssignedToGroupByAdmin = async (user) => {

    const data = await RestaurantAssignment.find({ restaurantAssignedBy: "Admin" })
        .sort({ createdAt: -1 })
        .populate("restaurantId");;

    if (!data || data.length === 0) {
        return { message: "No Data found." }
    }

    return {
        message: msg.success,
        data: data
    }
}

module.exports = {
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
};