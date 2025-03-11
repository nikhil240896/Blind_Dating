const { RestaurantAssignment } = require("../model/restaurantAssignment.model");
const { User } = require("../../../../user/Registration/models/user.model");
const { admin_Restaurant } = require("../../login_restaurant/model/restaurant.model");
const { Group } = require("../../groupusers/model/groupusers.model");
const { Notification } = require("../../notification/model/notification.model");
const { getFcmTokensForRestaurants } = require("../../../../../util/getFcmTokensForRestaurants");
const { sendFirebaseNotification } = require("../../../../../util/sendFirebaseNotification");

const { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew } = require("../../../../../util/getNextWednesday");

const { findNearbyRestaurants } = require("../../../../../util/findNearbyRestaurants");

// async function assignRestaurantsToGroups() {
//     try {
//         const groups = await Group.find({ grouped: true, restaurantAssigned : false })
//             .populate({
//                 path: "users",
//                 select: "location", // Fetch only location to optimize query
//             });

//         for (const group of groups) {
//             if (!group.users.length || !group.users[0].location?.coordinates) continue;

//             const [longitude, latitude] = group.users[0].location.coordinates;

//             // const nearbyRestaurants = await admin_Restaurant.find({  // more accurate
//             //     location: {
//             //       $near: {
//             //         $geometry: {
//             //           type: "Point",
//             //           coordinates: [longitude, latitude]
//             //         },
//             //         $maxDistance: 2000 // 2 km radius
//             //       }
//             //     }
//             //   });

//             const nearbyRestaurants = await admin_Restaurant.find(
//                 {
//                     location: {
//                         $geoWithin: {
//                             $centerSphere: [[longitude, latitude], 2 / 6378.1], // Convert 2km to radians
//                         },
//                     },
//                 },
//                 "_id" // Fetch only _id to reduce data load
//             );

//             if (!nearbyRestaurants) console.log("No restaurants found")


//             const assignments = nearbyRestaurants.map((restaurant) => ({
//                 groupId: group._id,
//                 restaurantId: restaurant._id,
//                 groupSize: group.size,
//                 meetingDate: group.meetingDate,
//                 //status: "pending",
//             }));

//             await RestaurantAssignment.insertMany(assignments); // Bulk insert

//             // Create notifications for each restaurant
//             const notifications = nearbyRestaurants.map((restaurant) => ({
//                 title: "New Group Assignment",
//                 body: `A new group of size ${group.size} has been assigned to your restaurant.`,
//                 restaurantId: restaurant._id,
//             }));

//             await Notification.insertMany(notifications); // Save notifications

//             // Extract restaurant IDs and fetch FCM tokens
//             const restaurantIds = nearbyRestaurants.map((r) => r._id);
//             const fcmTokens = await getFcmTokensForRestaurants(restaurantIds);

//             // Send Firebase notification
//             await sendFirebaseNotification(fcmTokens, "New Group Assignment", `A new group of size ${group.size} has been assigned to your restaurant.`);

//             // **Update group status to indicate restaurant is assigned**
//             await Group.findByIdAndUpdate(group._id, { restaurantAssigned: true });

//         }

//     } catch (error) {
//         console.error("Error assigning restaurants:", error);
//     }
// }



async function assignRestaurantsToGroups() {
    try {
        const groups = await Group.find({ grouped: true, restaurantAssigned: false })
            .populate({
                path: "users",
                select: "location", // Fetch only location to optimize query
            });

        let updatedGroupIds = []; // Store groups that get assigned restaurants
        let allAssignments = [];
        let allNotifications = [];
        let restaurantIds = new Set(); // Avoid duplicate restaurant lookups

        for (const group of groups) {
            if (!group.users.length || !group.users[0].location?.coordinates) continue;

            const [longitude, latitude] = group.users[0].location.coordinates;

            const nearbyRestaurants = await admin_Restaurant.find(
                {
                    location: {
                        $geoWithin: {
                            $centerSphere: [[longitude, latitude], 2 / 6378.1], // Convert 2km to radians
                        },
                    },
                },
                "_id" // Fetch only _id to reduce data load
            );

            if (!nearbyRestaurants.length) continue;

            updatedGroupIds.push(group._id); // Store group ID for bulk update

            // Prepare restaurant assignments
            allAssignments.push(
                ...nearbyRestaurants.map((restaurant) => ({
                    groupId: group._id,
                    restaurantId: restaurant._id,
                    groupSize: group.size,
                    meetingDate: group.meetingDate,
                }))
            );

            // Prepare notifications
            allNotifications.push(
                ...nearbyRestaurants.map((restaurant) => ({
                    title: "New Group Assignment",
                    body: `A new group of size ${group.size} has been assigned to your restaurant.`,
                    restaurantId: restaurant._id,
                }))
            );

            // Collect restaurant IDs for fetching FCM tokens
            nearbyRestaurants.forEach((r) => restaurantIds.add(r._id.toString()));
        }

        // Bulk insert assignments & notifications if there are any
        if (allAssignments.length) {
            await RestaurantAssignment.insertMany(allAssignments);
            await Notification.insertMany(allNotifications);
        }

        // Bulk update the groups to mark `restaurantAssigned: true`
        if (updatedGroupIds.length) {
            await Group.updateMany(
                { _id: { $in: updatedGroupIds } },
                { restaurantAssigned: true }
            );
        }

        // Fetch and send notifications in bulk
        if (restaurantIds.size) {
            const fcmTokens = await getFcmTokensForRestaurants([...restaurantIds]);
            await sendFirebaseNotification(
                fcmTokens,
                "New Group Assignment",
                "A new group has been assigned to your restaurant."
            );
        }

    } catch (error) {
        console.error("Error assigning restaurants:", error);
    }
}




module.exports = {
    assignRestaurantsToGroups
};
