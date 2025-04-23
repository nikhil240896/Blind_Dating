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



const createGroups1 = async () => {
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
                                    grouped: true,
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


// const createGroups = async () => {
//     try {
//         console.log("===================>>>>>>>>>>>>>>>........");

//         // Fetch users with pending bookings
//         let pendingBookings = await Booking.find({ status: "pending", grouped: false })
//             .populate("userId")
//             .lean();

//         if (!pendingBookings.length) return console.log("No pending bookings found.");

//         let users = pendingBookings.map(booking => booking.userId).filter(user => user); // Ensure user exists

//         // Separate users into two categories: 18-21 and above 21
//         let ageGroup18to21 = users.filter(user => user.yourAge >= 18 && user.yourAge < 21);
//         let ageGroupAbove21 = users.filter(user => user.yourAge >= 21);

//         // Function to process an age group
//         const processAgeGroup = async (ageGroup, strictFiltering = true, maxAgeDifference = 3) => {
//             if (!ageGroup.length) return;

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

//             let ungroupedUsers = [];

//             for (const locationGroup of groupedByLocation) {
//                 let ageFilteredGroups = groupUsersByAge(locationGroup, maxAgeDifference);

//                 if (ageFilteredGroups.length === 0 && maxAgeDifference < 7) {
//                     console.log(`Retrying with increased age difference: ${maxAgeDifference + 2} years`);
//                     return await processAgeGroup(ageGroup, strictFiltering, maxAgeDifference + 2);
//                 }

//                 for (const ageGroup of ageFilteredGroups) {
//                     const hobbyFilteredGroups = groupUsersByHobby(ageGroup);

//                     for (const hobbyGroup of hobbyFilteredGroups) {
//                         let finalGroups = [];

//                         if (strictFiltering) {
//                             // Apply meal, venue, and budget filters in first attempt
//                             const mealFilteredGroups = groupUsersByMealPreference(hobbyGroup);
//                             for (const mealGroup of mealFilteredGroups) {
//                                 const venueFilteredGroups = groupUsersByVenuePreference(mealGroup);
//                                 for (const venueGroup of venueFilteredGroups) {
//                                     const budgetFilteredGroups = groupUsersByBudget(venueGroup);
//                                     finalGroups.push(...budgetFilteredGroups);
//                                 }
//                             }
//                         } else {
//                             // Skip meal, venue, and budget filters in retry
//                             finalGroups.push(hobbyGroup);
//                         }

//                         for (const finalGroup of finalGroups) {
//                             // Form groups based on gender balance
//                             const { groups, ungroupedUsers: remainingUsers } = balanceGender(finalGroup);

//                             for (const genderBalancedGroup of groups) {
//                                 await Group.create({
//                                     users: genderBalancedGroup.map(user => user._id),
//                                     size: genderBalancedGroup.length,
//                                     grouped: true,
//                                     meetingDate: getNextWednesdayNew()
//                                 });

//                                 // Update user bookings as grouped
//                                 await Booking.updateMany(
//                                     { userId: { $in: genderBalancedGroup.map(user => user._id) } },
//                                     { $set: { grouped: true } }
//                                 );

//                                 console.log(`Group created with ${genderBalancedGroup.length} users`);
//                             }

//                             ungroupedUsers.push(...remainingUsers);
//                         }
//                     }
//                 }
//             }

//             return ungroupedUsers;
//         };

//         // Process both age groups separately with strict filtering
//         let ungrouped18to21 = await processAgeGroup(ageGroup18to21, true);
//         let ungroupedAbove21 = await processAgeGroup(ageGroupAbove21, true);

//         // Retry grouping ungrouped users without meal, venue, and budget filters
//         if (ungrouped18to21.length) {
//             console.log(`Retrying ungrouped users (18-21) without strict filters...`);
//             await processAgeGroup(ungrouped18to21, false);
//         }

//         if (ungroupedAbove21.length) {
//             console.log(`Retrying ungrouped users (above 21) without strict filters...`);
//             await processAgeGroup(ungroupedAbove21, false);
//         }
//     } catch (error) {
//         console.error("Error creating groups:", error);
//     }
// };



// Changes in Latest (Working)
const createGroups9 = async () => {
    try {
        console.log("========== Running Grouping Cron ==========");

        let pendingBookings = await Booking.find({ status: "pending", grouped: false }).populate("userId").lean();
        if (!pendingBookings.length) return console.log("No pending bookings found.");

        let users = pendingBookings.map(booking => booking.userId).filter(user => user);

        let ageGroup18to21 = users.filter(user => user.yourAge >= 18 && user.yourAge < 21);
        let ageGroupAbove21 = users.filter(user => user.yourAge >= 21);

        let allUngroupedUsers = [];

        // Function to process an age group
        const processAgeGroup = async (ageGroup, strictFiltering = true, maxAgeDifference = 3) => {
            if (!ageGroup.length) return [];

            let groupedByLocation = [];
            let radius = 3;

            while (radius <= 7 && groupedByLocation.length === 0) {
                console.log(`Trying to group users within ${radius} km radius...`);
                groupedByLocation = groupUsersByLocation(ageGroup, radius);
                radius += 2;
            }

            if (!groupedByLocation.length) return ageGroup; // Return ungrouped users

            let ungroupedUsers = [];

            for (const locationGroup of groupedByLocation) {
                let ageFilteredGroups = groupUsersByAge(locationGroup, maxAgeDifference);
                if (ageFilteredGroups.length === 0) continue;

                for (const ageGroup of ageFilteredGroups) {
                    const hobbyFilteredGroups = groupUsersByHobby(ageGroup);

                    for (const hobbyGroup of hobbyFilteredGroups) {
                        let finalGroups = [];

                        if (strictFiltering) {
                            const mealFilteredGroups = groupUsersByMealPreference(hobbyGroup);
                            for (const mealGroup of mealFilteredGroups) {
                                const venueFilteredGroups = groupUsersByVenuePreference(mealGroup);
                                for (const venueGroup of venueFilteredGroups) {
                                    const budgetFilteredGroups = groupUsersByBudget(venueGroup);
                                    finalGroups.push(...budgetFilteredGroups);
                                }
                            }
                        } else {
                            finalGroups.push(hobbyGroup);
                        }

                        for (const finalGroup of finalGroups) {
                            const { groups, ungroupedUsers: remainingUsers } = balanceGender(finalGroup);

                            if (groups.length) {
                                const groupDocs = groups.map(group => ({
                                    users: group.map(user => user._id),
                                    size: group.length,
                                    grouped: true,
                                    meetingDate: getNextWednesdayNew()
                                }));

                                await Group.insertMany(groupDocs);
                                await Booking.updateMany(
                                    { userId: { $in: groups.flat().map(user => user._id) } },
                                    { $set: { grouped: true } }
                                );
                                console.log(`Created ${groups.length} groups.`);
                            }

                            ungroupedUsers.push(...remainingUsers);
                        }
                    }
                }
            }

            return ungroupedUsers; // Collect remaining users for retry
        };

        // Process both age groups with strict filters
        allUngroupedUsers.push(...await processAgeGroup(ageGroup18to21, true));
        allUngroupedUsers.push(...await processAgeGroup(ageGroupAbove21, true));

        // Retry immediately in the same iteration for ungrouped users
        if (allUngroupedUsers.length) {
            console.log(`Retrying ${allUngroupedUsers.length} ungrouped users without strict filters...`);
            await processAgeGroup(allUngroupedUsers, false);
        }

        console.log("========== Grouping Cron Completed ==========");
    } catch (error) {
        console.error("Error creating groups:", error);
    }
};

// More users are grouped but, hobbies are not common inside a group
const createGroups24More = async () => {
    try {
        console.log("========== Running Grouping Cron ==========");

        let pendingBookings = await Booking.find({ status: "pending", grouped: false }).populate("userId").lean();
        if (!pendingBookings.length) return console.log("No pending bookings found.");

        let users = pendingBookings.map(booking => booking.userId).filter(user => user);
        let ageGroup18to21 = users.filter(user => user.yourAge >= 18 && user.yourAge < 21);
        let ageGroupAbove21 = users.filter(user => user.yourAge >= 21);

        let allUngroupedUsers = [];

        // Function to process an age group and create groups
        const processAgeGroup = async (ageGroup, strictFiltering = true, maxAgeDifference = 3) => {
            if (!ageGroup.length) return [];

            let groupedByLocation = [];
            let radius = 3;
            while (radius <= 7 && groupedByLocation.length === 0) {
                console.log(`Trying to group users within ${radius} km radius...`);
                groupedByLocation = groupUsersByLocation(ageGroup, radius);
                radius += 2;
            }

            if (!groupedByLocation.length) return ageGroup;

            let ungroupedUsers = [];

            for (const locationGroup of groupedByLocation) {
                let ageFilteredGroups = groupUsersByAge(locationGroup, maxAgeDifference);
                if (ageFilteredGroups.length === 0) continue;

                for (const ageGroup of ageFilteredGroups) {
                    let finalGroups = [ageGroup];

                    if (strictFiltering) {
                        finalGroups = groupUsersByHobby(ageGroup)
                            .flatMap(groupUsersByMealPreference)
                            .flatMap(groupUsersByVenuePreference)
                            .flatMap(groupUsersByBudget);
                    }

                    for (const finalGroup of finalGroups) {
                        const { groups, ungroupedUsers: remainingUsers } = balanceGender(finalGroup);

                        if (groups.length) {
                            await Group.insertMany(groups.map(g => ({
                                users: g.map(user => user._id),
                                size: g.length,
                                grouped: true,
                                meetingDate: getNextWednesdayNew()
                            })));

                            await Booking.updateMany(
                                { userId: { $in: groups.flat().map(user => user._id) } },
                                { $set: { grouped: true } }
                            );

                            console.log(`Created ${groups.length} groups`);
                        }

                        ungroupedUsers.push(...remainingUsers);
                    }
                }
            }

            return ungroupedUsers;
        };

        // Process both age groups with strict filters
        allUngroupedUsers.push(...await processAgeGroup(ageGroup18to21, true));
        allUngroupedUsers.push(...await processAgeGroup(ageGroupAbove21, true));

        // Retry for remaining users immediately
        if (allUngroupedUsers.length) {
            console.log(`Retrying ${allUngroupedUsers.length} ungrouped users without strict filters...`);
            await processAgeGroup(allUngroupedUsers, false);
        }

        console.log("========== Grouping Cron Completed ==========");
    } catch (error) {
        console.error("Error creating groups:", error);
    }
};


// Latest (Working)
const createGroups = async () => {
    try {
        console.log("========== Running Grouping Cron ==========");

        const nextWednesday = getNextWednesdayNew();
        const startOfDayNextWednesday = new Date(nextWednesday.setHours(0, 0, 0, 0));

        // let pendingBookings = await Booking.find({
        //     status: "pending",
        //     grouped: false,
        // }).populate("userId").lean();

        let pendingBookings = await Booking.find({
            status: "pending",
            grouped: false,
            meetingDate: {
                $gte: startOfDayNextWednesday,
                $lt: new Date(startOfDayNextWednesday).setDate(startOfDayNextWednesday.getDate() + 1) // Check only the date, not time
            }
        }).populate("userId").lean();

        if (!pendingBookings.length) return console.log("No pending bookings found.");

        let users = pendingBookings.map(booking => booking.userId).filter(user => user);

        let ageGroup18to21 = users.filter(user => user.yourAge >= 18 && user.yourAge < 21);
        let ageGroupAbove21 = users.filter(user => user.yourAge >= 21);

        let allUngroupedUsers = [];

        // Function to process an age group
        const processAgeGroup = async (ageGroup, strictFiltering = true, maxAgeDifference = 3) => {
            if (!ageGroup.length) return [];

            let groupedByLocation = [];
            let radius = 3;

            while (radius <= 7 && groupedByLocation.length === 0) {
                console.log(`Trying to group users within ${radius} km radius...`);
                groupedByLocation = groupUsersByLocation(ageGroup, radius);
                radius += 2;
            }

            if (!groupedByLocation.length) return ageGroup; // Return ungrouped users

            let ungroupedUsers = [];

            for (const locationGroup of groupedByLocation) {
                let ageFilteredGroups = groupUsersByAge(locationGroup, maxAgeDifference);
                if (ageFilteredGroups.length === 0) continue;

                for (const ageGroup of ageFilteredGroups) {
                    const hobbyFilteredGroups = groupUsersByHobby(ageGroup);

                    for (const hobbyGroup of hobbyFilteredGroups) {
                        let finalGroups = [];

                        if (strictFiltering) {
                            const mealFilteredGroups = groupUsersByMealPreference(hobbyGroup);
                            for (const mealGroup of mealFilteredGroups) {
                                const venueFilteredGroups = groupUsersByVenuePreference(mealGroup);
                                for (const venueGroup of venueFilteredGroups) {
                                    const budgetFilteredGroups = groupUsersByBudget(venueGroup);
                                    finalGroups.push(...budgetFilteredGroups);
                                }
                            }
                        } else {
                            finalGroups.push(hobbyGroup);
                        }

                        for (const finalGroup of finalGroups) {
                            const { groups, ungroupedUsers: remainingUsers } = balanceGender(finalGroup);
                            for (const genderBalancedGroup of groups) {
                                await Group.create({
                                    users: genderBalancedGroup.map(user => user._id),
                                    size: genderBalancedGroup.length,
                                    grouped: true,
                                    meetingDate: getNextWednesdayNew()
                                });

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

            return ungroupedUsers; // Collect remaining users for retry
        };

        // Process both age groups with strict filters
        allUngroupedUsers.push(...await processAgeGroup(ageGroup18to21, true));
        allUngroupedUsers.push(...await processAgeGroup(ageGroupAbove21, true));

        // Retry once for all ungrouped users, without strict filters
        if (allUngroupedUsers.length) {
            console.log(`Retrying ${allUngroupedUsers.length} ungrouped users without strict filters...`);
            await processAgeGroup(allUngroupedUsers, false);
        }

        console.log("========== Grouping Cron Completed ==========");
    } catch (error) {
        console.error("Error creating groups:", error);
    }
};



module.exports = {
    createGroups
};
