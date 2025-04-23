const { UngroupedUsersGroup } = require("../model/ungroupedUsersGroup.model");
const { Booking } = require("../../../../user/restaurant_booking/model/booking.model");
const { groupUsersByLocation, balanceGender, calculateDistance } = require("../../../../../util/groupUsersFiltrationFunctions");
const { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew } = require("../../../../../util/getNextWednesday");


const groupUngroupedUsers = async () => {

    console.log("==============Running=======================")

    const nextWednesday = getNextWednesdayNew();
    const startOfDayNextWednesday = new Date(nextWednesday.setHours(0, 0, 0, 0));

    try {
        let pendingBookings = await Booking.find({ 
            status: "pending", 
            temporaryGrouped: false, 
            grouped : false,
            meetingDate: {
                $gte: startOfDayNextWednesday,
                $lt: new Date(startOfDayNextWednesday).setDate(startOfDayNextWednesday.getDate() + 1) // Check only the date, not time
            }
         })
            .populate("userId")
            .lean();
    
        if (!pendingBookings.length || pendingBookings.length === 0) return console.log("No pending bookings found.");
    
        let users = pendingBookings.map(booking => booking.userId).filter(user => user); // Ensure user exists
    
        let ageGroup18to21 = users.filter(user => user.yourAge >= 18 && user.yourAge < 21);
        let ageGroupAbove21 = users.filter(user => user.yourAge >= 21);
    
        // Function to process users by age group
        const processAgeGroup = async (ageGroup) => {
            let groupedByLocation = [];
            let radius = 3;
    
            // Try grouping users within 3 km, 5 km, and 7 km radius
            while (radius <= 7 && groupedByLocation.length === 0) {
                console.log(`Trying to group users within ${radius} km radius...`);
                groupedByLocation = groupUsersByLocation(ageGroup, radius);
                radius += 2; // Increase radius to 5 km, then 7 km if needed
            }
    
            if (!groupedByLocation.length) {
                console.log("No groups could be formed even at 7 km radius.");
                return;
            }
    
            // Process the grouped users
            for (const locationGroup of groupedByLocation) {
                // Apply the gender balance logic
                const { groups, ungroupedUsers } = balanceGender(locationGroup);
    
                // Insert gender-balanced groups into the UngroupedUsersGroup model
                for (const genderBalancedGroup of groups) {
                    // Create group document
                    const newGroup = await UngroupedUsersGroup.create({
                        users: genderBalancedGroup.map(user => user._id),
                        size: genderBalancedGroup.length,
                        meetingDate: getNextWednesdayNew() // Assuming this function gives the meeting date
                    });

                    await Booking.updateMany(
                        { userId : { $in: genderBalancedGroup.map(user => user._id) } },
                        { $set : { temporaryGrouped: true } }
                    )
    
                    console.log(`Group created with ${genderBalancedGroup.length} users`);
                }
    
                // Handle any remaining ungrouped users (if necessary)
                if (ungroupedUsers.length) {
                    console.log("There are ungrouped users remaining:", ungroupedUsers);
                }
            }
        };
    
        // Process both age groups (18-21 and above 21)
        if (ageGroup18to21.length) {
            console.log("Processing age group 18-21...");
            await processAgeGroup(ageGroup18to21);
        }
    
        if (ageGroupAbove21.length) {
            console.log("Processing age group 21+...");
            await processAgeGroup(ageGroupAbove21);
        }
    } catch (error) {
        console.error("Error creating groups:", error);
    }

};

module.exports = {
    groupUngroupedUsers
};