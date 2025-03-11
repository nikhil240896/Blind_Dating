const { RestaurantAssignment } = require("../../restaurantAssignment/model/restaurantAssignment.model");
const { Group } = require("../../groupusers/model/groupusers.model");
const { msg } = require("../../../../../../config/message");

const getGroupsWithRestaurantForAdmin = async (user, body) => {

    let getGroups;

    if (body.status === "Accept") {
        getGroups = await RestaurantAssignment.find({ status: body.status }).sort({ meetingDate: -1 }).populate("restaurantId");
    }

    // if (body.status === "Reject") {
    //     getGroups = await RestaurantAssignment.find({ status: body.status }).sort({ meetingDate: -1 }).populate("restaurantId");
    // }

    // Fetch groups where status is "Reject", excluding groups that have been accepted
    if (body.status === "Reject") {
        // Find groupIds where status is "Accept" and exclude those groupIds from Reject query
        const acceptedGroups = await RestaurantAssignment.find({ status: "Accept" }).select("groupId");

        const rejectedGroupIds = acceptedGroups.map(group => group.groupId);

        getGroups = await RestaurantAssignment.find({
            status: "Reject",
            groupId: { $nin: rejectedGroupIds } // Exclude groups with already accepted status
        })
            .sort({ meetingDate: -1 })
            .populate("restaurantId");
    }

    if (body.status === "Pending") {
        // Aggregating to group by `groupId` and take the latest one for each group
        getGroups = await RestaurantAssignment.aggregate([
            { $match: { status: "Pending" } }, // Filter by Pending status
            { $sort: { meetingDate: -1 } }, // Sort by meetingDate, latest first
            { $group: {
                _id: "$groupId", // Group by groupId
                latestAssignment: { $first: "$$ROOT" } // Take the first (latest) assignment for each group
            }},
            { $replaceRoot: { newRoot: "$latestAssignment" } } // Replace the root document with the latest assignment
        ]);

        // After aggregation, populate the restaurantId field
        if (getGroups.length > 0) {
            getGroups = await RestaurantAssignment.populate(getGroups, { path: "restaurantId" });
        }
    }

    if (!getGroups || getGroups.length === 0) return { message: "No data found." };

    return {
        message: msg.success,
        data: getGroups,
        length: getGroups.length
    }
};


// const getGroupsWithRestaurantForAdmin = async (user, body) => {

//     let getGroups;

//     // Common aggregation pipeline to get groups with pending, accepted, or rejected statuses
//     const matchStatus = { status: body.status };

//     // Filter by status and sort by meetingDate
//     const aggregationPipeline = [
//         { $match: matchStatus },
//         { $sort: { meetingDate: -1 } },
//         { $group: {
//             _id: "$groupId",  // Group by groupId to ensure only one entry per group
//             restaurantAssignments: { $push: "$$ROOT" }  // Collect all restaurant assignments for that group
//         }},
//         { $project: {
//             groupId: "$_id",  // Bring back the groupId
//             restaurantAssignments: { $arrayElemAt: ["$restaurantAssignments", 0] }  // Get the first restaurant assignment (or adjust logic to handle more)
//         }},
//         { $lookup: {
//             from: "restaurants", // The collection name for restaurants, change if different
//             localField: "restaurantAssignments.restaurantId",
//             foreignField: "_id",
//             as: "restaurant"
//         }},
//         { $unwind: "$restaurant" }, // Unwind to get the restaurant data into the final result
//         { $project: {
//             groupId: 1,
//             status: "$restaurantAssignments.status",
//             restaurant: 1,
//             meetingDate: "$restaurantAssignments.meetingDate",
//             groupSize: "$restaurantAssignments.groupSize",
//             meetingConcluded: "$restaurantAssignments.meetingConcluded",
//             createdAt: "$restaurantAssignments.createdAt"
//         }}
//     ];

//     // Handle the specific status cases
//     if (body.status === "Accept" || body.status === "Reject" || body.status === "Pending") {
//         getGroups = await RestaurantAssignment.aggregate(aggregationPipeline);
//     }

//     if (!getGroups || getGroups.length === 0) return { message: "No data found." };

//     return {
//         message: "Success",
//         data: getGroups
//     }
// };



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