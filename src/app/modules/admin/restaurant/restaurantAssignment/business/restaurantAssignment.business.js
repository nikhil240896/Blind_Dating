const { RestaurantAssignment } = require("../model/restaurantAssignment.model");
const { User } = require("../../../../user/Registration/models/user.model");
const { admin_Restaurant } = require("../../login_restaurant/model/restaurant.model");
const { Group } = require("../../groupusers/model/groupusers.model");

const { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew } = require("../../../../../util/getNextWednesday");

const { findNearbyRestaurants } = require("../../../../../util/findNearbyRestaurants");

async function assignRestaurantsToGroups() {
    try {
        const groups = await Group.find({ groupAccepted: false })
            .populate({
                path: "users",
                select: "location", // Fetch only location to optimize query
            });

        for (const group of groups) {
            if (!group.users.length || !group.users[0].location?.coordinates) continue;

            const [longitude, latitude] = group.users[0].location.coordinates;

            // const nearbyRestaurants = await admin_Restaurant.find({
            //     location: {
            //       $near: {
            //         $geometry: {
            //           type: "Point",
            //           coordinates: [longitude, latitude]
            //         },
            //         $maxDistance: 2000 // 2 km radius
            //       }
            //     }
            //   });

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

            if(!nearbyRestaurants) console.log("============ No restaurants found")

            if (nearbyRestaurants.length) {
                const assignments = nearbyRestaurants.map((restaurant) => ({
                    groupId: group._id,
                    restaurantId: restaurant._id,
                    groupSize: group.size,
                    meetingDate: group.meetingDate,
                    //status: "pending",
                }));

                await RestaurantAssignment.insertMany(assignments); // Bulk insert

                console.log("=================>>>>>>>>>>>>>>>>>>>>")
            }

            // Send notification logic here if required
        }

    } catch (error) {
        console.error("Error assigning restaurants:", error);
    }
}



module.exports = {
    assignRestaurantsToGroups
};
