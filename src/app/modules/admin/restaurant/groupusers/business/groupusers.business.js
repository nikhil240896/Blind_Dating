const { Group } = require("../model/groupusers.model");
const { User } = require("../../../../user/Registration/models/user.model");
const { admin_Restaurant } = require("../../../../admin/restaurant/login_restaurant/model/restaurant.model");
const {
    Booking,
} = require("../../../../user/restaurant_booking/model/booking.model");

const { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew } = require("../../../../../util/getNextWednesday");

const {
    groupUsersByLocation,
    groupUsersByAge,
    balanceGender,
    calculateDistance,
    groupUsersByHobby,
    groupUsersByMealPreference,
    groupUsersByVenuePreference,
    groupUsersByBudget } = require("../../../../../util/groupUsersFiltrationFunctions");

const {
    findNearbyRestaurants,
    normalizeHobbies,
} = require("../../../../../util/findNearbyRestaurants");



// const groupUsers = async () => {
//     try {
//         const approvedBookings = await Booking.aggregate([
//             { $match: { status: "accepted", grouped: false } },
//             { $lookup: { from: "users", localField: "userId", foreignField: "_id", as: "userDetails" } },
//             { $unwind: "$userDetails" },
//             {
//                 $group: {
//                     _id: "$restaurantId",
//                     users: { $push: "$userDetails" }
//                 }
//             }
//         ]);

//         console.log("====================inside the controller =========>>>>>>>>>>>>>>", approvedBookings);

//         let ungroupedUsers = [];
//         let bulkGroupOperations = [];
//         let bulkBookingUpdates = [];

//         for (let restaurantGroup of approvedBookings) {
//             const { _id: restaurantId, users } = restaurantGroup;

//             if (users.length < 6) {
//                 ungroupedUsers.push(...users);
//                 continue;
//             }

//             let males = users.filter(user => user.gender === "Male");
//             let females = users.filter(user => user.gender === "Female");

//             // Create groups of 6 first
//             while (males.length >= 3 && females.length >= 3) {
//                 let tempGroup = [];

//                 // Pick 3 males and 3 females
//                 for (let i = 0; i < 3; i++) {
//                     tempGroup.push(males.shift(), females.shift());
//                 }

//                 // Ensure common hobbies
//                 const commonHobbies = tempGroup.reduce((acc, user) => acc.filter(hobby => user.hobbies.includes(hobby)), tempGroup[0].hobbies);
//                 if (commonHobbies.length === 0) continue; // Skip if no common hobby

//                 // Ensure age difference within 2 years
//                 const ages = tempGroup.map(user => Number(user.yourAge));
//                 const ageDifference = Math.max(...ages) - Math.min(...ages);
//                 if (ageDifference > 3) continue; // Skip if age difference > 3 years

//                 // Prepare bulk group creation and booking updates
//                 bulkGroupOperations.push({
//                     insertOne: {
//                         document: {
//                             restaurantId,
//                             users: tempGroup.map(u => u._id),
//                             size: 6,
//                             meetingDate: getNextWednesdayNew()
//                         }
//                     }
//                 });

//                 bulkBookingUpdates.push(...tempGroup.map(user => ({
//                     updateOne: {
//                         filter: { userId: user._id, restaurantId },
//                         update: { $set: { grouped: true } }
//                     }
//                 })));
//             }

//             // Assign leftover users to groups of up to 8
//             let remainingUsers = [...males, ...females];
//             if (remainingUsers.length >= 2) {
//                 let tempGroup = [...remainingUsers];

//                 while (remainingUsers.length > 0 && tempGroup.length < 8) {
//                     const newUser = remainingUsers.shift();

//                     // Ensure common hobbies with existing group
//                     const commonHobbies = tempGroup.reduce((acc, user) => acc.filter(hobby => newUser.hobbies.includes(hobby)), tempGroup[0].hobbies);
//                     if (commonHobbies.length === 0) continue;

//                     // Ensure age difference within range
//                     const ages = [...tempGroup, newUser].map(u => u.yourAge);
//                     const ageDifference = Math.max(...ages) - Math.min(...ages);
//                     if (ageDifference > 3) continue;

//                     // Ensure gender balance
//                     let maleCount = tempGroup.filter(u => u.gender === "Male").length;
//                     let femaleCount = tempGroup.filter(u => u.gender === "Female").length;

//                     if (newUser.gender === "Male" && maleCount < 3) {
//                         tempGroup.push(newUser);
//                     } else if (newUser.gender === "Female" && femaleCount < 3) {
//                         tempGroup.push(newUser);
//                     }
//                 }

//                 if (tempGroup.length >= 6) {
//                     bulkGroupOperations.push({
//                         insertOne: {
//                             document: {
//                                 restaurantId,
//                                 users: tempGroup.map(u => u._id),
//                                 size: tempGroup.length,
//                                 meetingDate: getNextWednesdayNew()
//                             }
//                         }
//                     });

//                     bulkBookingUpdates.push(...tempGroup.map(user => ({
//                         updateOne: {
//                             filter: { userId: user._id },
//                             update: { $set: { grouped: true, restaurantId } }
//                         }
//                     })));
//                 } else {
//                     ungroupedUsers.push(...tempGroup);
//                 }
//             }
//         }

//         // Execute bulk operations
//         if (bulkGroupOperations.length > 0) {
//             await Group.bulkWrite(bulkGroupOperations);
//             console.log(`Created ${bulkGroupOperations.length} new groups`);
//         }

//         if (bulkBookingUpdates.length > 0) {
//             await Booking.bulkWrite(bulkBookingUpdates);
//             console.log(`Updated ${bulkBookingUpdates.length} bookings`);
//         }

//         // Reassign ungrouped users to nearby restaurants
//         if (ungroupedUsers.length > 0) {
//             console.log(`Reassigning ${ungroupedUsers.length} ungrouped users to nearby restaurants...`);

//             let reassignedUsers = new Set();

//             for (let user of ungroupedUsers) {
//                 if (reassignedUsers.has(user._id)) continue;

//                 let nearbyRestaurants = await findNearbyRestaurants(user.location, 2);

//                 for (let restaurant of nearbyRestaurants) {
//                     let existingGroup = await Group.findOne({
//                         restaurantId: restaurant._id,
//                         size: { $lte: 6 }
//                     });

//                     if (existingGroup) {
//                         const commonHobbies = existingGroup.users.reduce((acc, u) => acc.filter(hobby => user.hobbies.includes(hobby)), existingGroup.users[0].hobbies);
//                         if (commonHobbies.length === 0) continue;

//                         const ages = [...existingGroup.users, user].map(u => u.yourAge);
//                         const ageDifference = Math.max(...ages) - Math.min(...ages);
//                         if (ageDifference > 3) continue;

//                         let maleCount = existingGroup.users.filter(u => u.gender === "Male").length;
//                         let femaleCount = existingGroup.users.filter(u => u.gender === "Female").length;

//                         if (user.gender === "Male" && maleCount < 3) {
//                             existingGroup.users.push(user._id);
//                             existingGroup.size += 1;
//                             await existingGroup.save();
//                             await Booking.updateOne({ userId: user._id }, { $set: { grouped: true, restaurantId: restaurant._id } });
//                             reassignedUsers.add(user._id);
//                             console.log(`User ${user._id} reassigned to existing group at restaurant ${restaurant._id}`);
//                             break;
//                         } else if (user.gender === "Female" && femaleCount < 3) {
//                             existingGroup.users.push(user._id);
//                             existingGroup.size += 1;
//                             await existingGroup.save();
//                             await Booking.updateOne({ userId: user._id }, { $set: { grouped: true, restaurantId: restaurant._id } });
//                             reassignedUsers.add(user._id);
//                             console.log(`User ${user._id} reassigned to existing group at restaurant ${restaurant._id}`);
//                             break;
//                         }
//                     }
//                 }
//             }
//         }
//     } catch (error) {
//         console.log("An error occurred =======", error.stack);
//     }
// };


// 1

// const createGroups = async () => {
//     try {
//         // Fetch users with pending bookings
//         const pendingBookings = await Booking.find({ status: "pending", grouped: false })
//             .populate("userId")
//             .lean();

//         if (!pendingBookings.length) return console.log("No pending bookings found.");

//         const users = pendingBookings.map(booking => booking.userId);

//         // Group users by location (3 km radius)
//         const groupedByLocation = groupUsersByLocation(users, 3);

//         for (const locationGroup of groupedByLocation) {
//             // Filter by age difference (≤3 years)
//             const ageFilteredGroups = groupUsersByAge(locationGroup, 3);

//             for (const ageGroup of ageFilteredGroups) {
//                 // Ensure they share at least one hobby
//                 const hobbyFilteredGroups = groupUsersByHobby(ageGroup);

//                 for (const validGroup of hobbyFilteredGroups) {
//                     // Step 1: Form groups of 6, then extend to 7 or 8
//                     const { groups, ungroupedUsers } = balanceGender(validGroup);

//                     for (const genderBalancedGroup of groups) {
//                         // Create a new group in the database
//                         await Group.create({
//                             users: genderBalancedGroup.map(user => user._id),
//                             size: genderBalancedGroup.length,
//                             meetingDate: getNextWednesdayNew()
//                         });

//                         // Update user bookings as grouped
//                         await Booking.updateMany(
//                             { userId: { $in: genderBalancedGroup.map(user => user._id) } },
//                             { $set: { grouped: true, status: "accepted" } }
//                         );

//                         console.log(`Group created with ${genderBalancedGroup.length} users`);
//                     }

//                     // Any remaining ungrouped users will be considered in the next run
//                     if (ungroupedUsers.length) {
//                         console.log(`${ungroupedUsers.length} users remained ungrouped.`);
//                     }
//                 }
//             }
//         }
//     } catch (error) {
//         console.error("Error creating groups:", error);
//     }
// };


// 2 (Working)

    // const createGroups = async () => {
    //     try {
    //         console.log("===================>>>>>>>>>>>>>>>........")
    //         // Fetch users with pending bookings
    //         const pendingBookings = await Booking.find({ status: "pending", grouped: false })
    //             .populate("userId")
    //             .lean();

    //         if (!pendingBookings.length) return console.log("No pending bookings found.");

    //         const users = pendingBookings.map(booking => booking.userId).filter(user => user); // Ensure user exists

    //         // Separate users into two categories: 18-21 and above 21
    //         const ageGroup18to21 = users.filter(user => user.yourAge >= 18 && user.yourAge <= 21);
    //         const ageGroupAbove21 = users.filter(user => user.yourAge > 21);

    //         // Function to process each age group
    //         const processAgeGroup = async (ageGroup) => {
    //             if (!ageGroup.length) return;

    //             // Try grouping with increasing radius
    //             let groupedByLocation = [];
    //             let radius = 3;

    //             while (radius <= 7 && groupedByLocation.length === 0) {
    //                 console.log(`Trying to group users within ${radius} km radius...`);
    //                 groupedByLocation = groupUsersByLocation(ageGroup, radius);
    //                 radius += 2; // Increase radius to 5 km, then 7 km if needed
    //             }

    //             if (!groupedByLocation.length) {
    //                 console.log("No groups could be formed even at 7 km radius.");
    //                 return;
    //             }

    //             for (const locationGroup of groupedByLocation) {
    //                 // Filter by age difference (≤3 years)
    //                 const ageFilteredGroups = groupUsersByAge(locationGroup, 3);

    //                 for (const ageGroup of ageFilteredGroups) {
    //                     // Ensure they share at least one hobby
    //                     const hobbyFilteredGroups = groupUsersByHobby(ageGroup);

    //                     for (const hobbyGroup of hobbyFilteredGroups) {
    //                         // Filetr by meal preferene
    //                         const mealFilteredGroups = groupUsersByMealPreference(hobbyGroup);

    //                         for (const mealGroup of mealFilteredGroups) {
    //                             // Filetr by venue preferene
    //                             const venueFilteredGroups = groupUsersByVenuePreference(mealGroup);

    //                             for (const venueGroup of venueFilteredGroups) {
    //                                 // Apply budget filter
    //                                 const budgetFilteredGroups = groupUsersByBudget(venueGroup);

    //                                 for (const budgetGroup of budgetFilteredGroups) {

    //                                     // Step 1: Form groups of 6, then extend to 7 or 8
    //                                     const { groups, ungroupedUsers } = balanceGender(budgetGroup);

    //                                     for (const genderBalancedGroup of groups) {
    //                                         // Create a new group in the database
    //                                         await Group.create({
    //                                             users: genderBalancedGroup.map(user => user._id),
    //                                             size: genderBalancedGroup.length,
    //                                             meetingDate: getNextWednesdayNew()
    //                                         });

    //                                         // Update user bookings as grouped
    //                                         await Booking.updateMany(
    //                                             { userId: { $in: genderBalancedGroup.map(user => user._id) } },
    //                                             { $set: { grouped: true } }  // , status: "accepted"
    //                                         );

    //                                         console.log(`Group created with ${genderBalancedGroup.length} users`);
    //                                     }

    //                                     // Any remaining ungrouped users will be considered in the next run
    //                                     if (ungroupedUsers.length) {
    //                                         console.log(`${ungroupedUsers.length} users remained ungrouped.`);
    //                                     }
    //                                 }
    //                             }
    //                         }
    //                     }
    //                 }
    //             }
    //         };

    //         // Process both age groups separately
    //         await processAgeGroup(ageGroup18to21);
    //         await processAgeGroup(ageGroupAbove21);
    //     } catch (error) {
    //         console.error("Error creating groups:", error);
    //     }
    // };


    // 3

    const createGroups = async () => {
        try {
            console.log("===================>>>>>>>>>>>>>>>........");
    
            // Fetch users with pending bookings
            let pendingBookings = await Booking.find({ status: "pending", grouped: false })
                .populate("userId")
                .lean();
    
            if (!pendingBookings.length) return console.log("No pending bookings found.");
    
            let users = pendingBookings.map(booking => booking.userId).filter(user => user); // Ensure user exists
    
            // Separate users into two categories: 18-21 and above 21
            let ageGroup18to21 = users.filter(user => user.yourAge >= 18 && user.yourAge < 21);
            let ageGroupAbove21 = users.filter(user => user.yourAge >= 21);
    
            // Function to process an age group
            const processAgeGroup = async (ageGroup, strictFiltering = true) => {
                if (!ageGroup.length) return;
    
                let groupedByLocation = [];
                let radius = 3;
    
                while (radius <= 7 && groupedByLocation.length === 0) {
                    console.log(`Trying to group users within ${radius} km radius...`);
                    groupedByLocation = groupUsersByLocation(ageGroup, radius);
                    radius += 2; // Increase radius to 5 km, then 7 km if needed
                }
    
                if (!groupedByLocation.length) {
                    console.log("No groups could be formed even at 7 km radius.");
                    return;
                }
    
                let ungroupedUsers = [];
    
                for (const locationGroup of groupedByLocation) {
                    const ageFilteredGroups = groupUsersByAge(locationGroup, 3);
    
                    for (const ageGroup of ageFilteredGroups) {
                        const hobbyFilteredGroups = groupUsersByHobby(ageGroup);
    
                        for (const hobbyGroup of hobbyFilteredGroups) {
                            let finalGroups = [];
    
                            if (strictFiltering) {
                                // Apply meal, venue, and budget filters in first attempt
                                const mealFilteredGroups = groupUsersByMealPreference(hobbyGroup);
                                for (const mealGroup of mealFilteredGroups) {
                                    const venueFilteredGroups = groupUsersByVenuePreference(mealGroup);
                                    for (const venueGroup of venueFilteredGroups) {
                                        const budgetFilteredGroups = groupUsersByBudget(venueGroup);
                                        finalGroups.push(...budgetFilteredGroups);
                                    }
                                }
                            } else {
                                // Skip meal, venue, and budget filters in retry
                                finalGroups.push(hobbyGroup);
                            }
    
                            for (const finalGroup of finalGroups) {
                                // Form groups based on gender balance
                                const { groups, ungroupedUsers: remainingUsers } = balanceGender(finalGroup);
    
                                for (const genderBalancedGroup of groups) {
                                    await Group.create({
                                        users: genderBalancedGroup.map(user => user._id),
                                        size: genderBalancedGroup.length,
                                        grouped : true,
                                        meetingDate: getNextWednesdayNew()
                                    });
    
                                    // Update user bookings as grouped
                                    await Booking.updateMany(
                                        { userId: { $in: genderBalancedGroup.map(user => user._id) } },
                                        { $set: { grouped: true } }
                                    );
    
                                    console.log(`Group created with ${genderBalancedGroup.length} users`);
                                }
    
                                ungroupedUsers.push(...remainingUsers);
                            }
                        }
                    }
                }
    
                return ungroupedUsers;
            };
    
            // Process both age groups separately with strict filtering
            let ungrouped18to21 = await processAgeGroup(ageGroup18to21, true);
            let ungroupedAbove21 = await processAgeGroup(ageGroupAbove21, true);
    
            // Retry grouping ungrouped users without meal, venue, and budget filters
            if (ungrouped18to21.length) {
                console.log(`Retrying ungrouped users (18-21) without strict filters...`);
                await processAgeGroup(ungrouped18to21, false);
            }
    
            if (ungroupedAbove21.length) {
                console.log(`Retrying ungrouped users (above 21) without strict filters...`);
                await processAgeGroup(ungroupedAbove21, false);
            }
        } catch (error) {
            console.error("Error creating groups:", error);
        }
    };
    




module.exports = {
    createGroups
};
