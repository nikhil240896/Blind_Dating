const { Group } = require('../model/groupusers.model');
const { User } = require('../../../../user/Registration/models/user.model');
const { Restaurant } = require('../../../../admin/restaurant/login_restaurant/model/restaurant.model');
const { Booking } = require('../../../../user/restaurant_booking/model/booking.model');
const { getNextWednesday, getNextWednesdayIST } = require('../../../../../util/getNextWednesday');


// const groupUsers = async () => {
//     const approvedBookings = await Booking.find({ status: "approved" }).populate("userId");

//     const restaurantGroups = {};

//     // Group users by restaurant
//     approvedBookings.forEach((booking) => {
//         if (!restaurantGroups[booking.restaurantId]) {
//             restaurantGroups[booking.restaurantId] = [];
//         }
//         restaurantGroups[booking.restaurantId].push(booking.userId);
//     });

//     for (const [restaurantId, users] of Object.entries(restaurantGroups)) {
//         if (users.length < 6) continue; // Minimum users required for a group is 6

//         // Determine the best group size (6 or 8)
//         const totalUsers = users.length;
//         const groupSize = totalUsers % 6 <= totalUsers % 8 ? 6 : 8;

//         // Separate users by gender
//         let males = users.filter((user) => user.gender === "male");
//         let females = users.filter((user) => user.gender === "female");

//         let createdGroups = 0;

//         while (males.length >= groupSize / 2 && females.length >= groupSize / 2) {
//             let tempGroup = [];

//             // Pick `groupSize/2` males and `groupSize/2` females
//             for (let i = 0; i < groupSize / 2; i++) {
//                 tempGroup.push(males.shift());
//                 tempGroup.push(females.shift());
//             }

//             // Ensure at least one common hobby among all members
//             const commonHobbies = tempGroup.reduce((acc, user) => acc.filter((h) => user.hobbies.includes(h)), tempGroup[0].hobbies);
//             if (commonHobbies.length === 0) continue; // Skip if no common hobby

//             // Ensure age difference is within 2 years
//             const ages = tempGroup.map((u) => u.age);
//             const minAge = Math.min(...ages);
//             const maxAge = Math.max(...ages);
//             if (maxAge - minAge > 2) continue; // Skip if age difference > 2 years

//             // Create a new group
//             await Group.create({ restaurantId, users: tempGroup.map((u) => u._id), size: groupSize });

//             createdGroups++;
//             console.log(`Created group ${createdGroups} of ${groupSize} at restaurant ${restaurantId}`);
//         }

//         if (createdGroups === 0) {
//             console.log(`No valid groups could be formed for restaurant ${restaurantId}`);
//         }
//     }
// };


const groupUsers = async () => {
    console.log("==========================>>>>>>>>>>>>>>>>>>>>")
    const approvedBookings = await Booking.find({ status: "accepted", grouped: false }).populate("userId");
    //console.log("=============== Ran after 1 min ===================", approvedBookings)

    const restaurantGroups = {};

    // Group users by restaurant
    approvedBookings.forEach((booking) => {
        if (!restaurantGroups[booking.restaurantId]) {
            restaurantGroups[booking.restaurantId] = [];
        }
        restaurantGroups[booking.restaurantId].push(booking.userId);
    });

    for (const [restaurantId, users] of Object.entries(restaurantGroups)) {
        if (users.length < 6) continue; // Minimum users required for a group is 6

        // Determine the best group size (6 or 8)
        const totalUsers = users.length;
        const groupSize = totalUsers % 6 <= totalUsers % 8 ? 6 : 8;

        // Separate users by gender
        let males = users.filter((user) => user.gender === "Male");
        let females = users.filter((user) => user.gender === "Female");

        let createdGroups = 0;

        while (males.length >= groupSize / 2 && females.length >= groupSize / 2) {
            let tempGroup = [];

            // Pick `groupSize/2` males and `groupSize/2` females
            for (let i = 0; i < groupSize / 2; i++) {
                tempGroup.push(males.shift());
                tempGroup.push(females.shift());
            }

            // Ensure at least one common hobby among all members
            const commonHobbies = tempGroup.reduce((acc, user) => acc.filter((h) => user.hobbies.includes(h)), tempGroup[0].hobbies);
            if (commonHobbies.length === 0) continue; // Skip if no common hobby

            // Ensure age difference is within 2 years
            const ages = tempGroup.map((u) => u.age);
            const minAge = Math.min(...ages);
            const maxAge = Math.max(...ages);
            if (maxAge - minAge > 2) continue; // Skip if age difference > 2 years

            // Create a new group
            await Group.create({ restaurantId, users: tempGroup.map((u) => u._id), size: groupSize, meetingDate : getNextWednesday()}); // getNextWednesday

            // Mark these users as grouped
            await Booking.updateMany(
                { userId: { $in: tempGroup.map((u) => u._id) }, restaurantId },
                { $set: { grouped: true } }
            );

            createdGroups++;
            console.log(`Created group ${createdGroups} of ${groupSize} at restaurant ${restaurantId}`);
        }

        if (createdGroups === 0) {
            console.log(`No valid groups could be formed for restaurant ${restaurantId}`);
        }
    }
};

module.exports = { groupUsers };