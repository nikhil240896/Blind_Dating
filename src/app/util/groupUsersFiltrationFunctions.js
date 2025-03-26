function groupUsersByLocation(users, radius) {
    const groups = [];
    while (users.length) {
        const user = users.shift();
        const group = [user];
        for (let i = users.length - 1; i >= 0; i--) {
            if (calculateDistance(user.location, users[i].location) <= radius) {
                group.push(users.splice(i, 1)[0]);
            }
        }
        if (group.length > 1) groups.push(group);
    }
    return groups;
}


function groupUsersByAge(users, maxDifference) {
    const groups = [];
    users.sort((a, b) => a.yourAge - b.yourAge);

    while (users.length) {
        const baseUser = users.shift();
        const group = [baseUser];

        for (let i = users.length - 1; i >= 0; i--) {
            if (Math.abs(baseUser.yourAge - users[i].yourAge) <= maxDifference) {
                group.push(users.splice(i, 1)[0]);
            }
        }

        if (group.length > 1) groups.push(group);
    }
    return groups;
}



function balanceGender(users) {
    let males = users.filter(user => user.gender === "Male");
    let females = users.filter(user => user.gender === "Female");

    let groups = [];

    // Step 1: Create groups of 6 (allowed distributions: 3M-3F, 4M-2F, 2M-4F)
    while (males.length >= 3 && females.length >= 3) {
        groups.push(males.splice(0, 3).concat(females.splice(0, 3)));
    }

    while (males.length >= 4 && females.length >= 2) {
        groups.push(males.splice(0, 4).concat(females.splice(0, 2)));
    }

    while (males.length >= 2 && females.length >= 4) {
        groups.push(males.splice(0, 2).concat(females.splice(0, 4)));
    }

    let remainingUsers = [...males, ...females];

    // Step 2: Keep extending groups to 7 while possible
    let addedToSeven = true;
    while (addedToSeven) {
        addedToSeven = false;
        for (let group of groups) {
            if (group.length === 6) {
                for (let i = 0; i < remainingUsers.length; i++) {
                    let userToAdd = remainingUsers[i];
                    let tempGroup = [...group, userToAdd];

                    const maleCount = tempGroup.filter(u => u.gender === "Male").length;
                    const femaleCount = tempGroup.filter(u => u.gender === "Female").length;

                    // For a group of 7, we allow either (3M-4F) or (4M-3F)
                    if ((maleCount === 3 && femaleCount === 4) || (maleCount === 4 && femaleCount === 3)) {
                        group.push(userToAdd);
                        remainingUsers.splice(i, 1); // Remove the added user
                        addedToSeven = true;
                        break; // Stop after adding one valid user
                    }
                }
            }
        }
    }

    // Step 3: Keep extending groups to 8 while possible
    let addedToEight = true;
    while (addedToEight) {
        addedToEight = false;
        for (let group of groups) {
            if (group.length === 7) {
                for (let i = 0; i < remainingUsers.length; i++) {
                    let userToAdd = remainingUsers[i];
                    let tempGroup = [...group, userToAdd];

                    const maleCount = tempGroup.filter(u => u.gender === "Male").length;
                    const femaleCount = tempGroup.filter(u => u.gender === "Female").length;

                    // For a group of 8, we allow either (4M-4F) or (5M-3F)
                    if ((maleCount === 4 && femaleCount === 4) || (maleCount === 5 && femaleCount === 3)) {
                        group.push(userToAdd);
                        remainingUsers.splice(i, 1); // Remove the added user
                        addedToEight = true;
                        break; // Stop after adding one valid user
                    }
                }
            }
        }
    }

    // Step 4: Create all-male or all-female groups if ungrouped users remain
    while (remainingUsers.length >= 6) {
        const allMales = remainingUsers.filter(user => user.gender === "Male");
        const allFemales = remainingUsers.filter(user => user.gender === "Female");

        if (allMales.length >= 6) {
            groups.push(allMales.splice(0, 6));
            remainingUsers = [...allMales, ...allFemales];
        } else if (allFemales.length >= 6) {
            groups.push(allFemales.splice(0, 6));
            remainingUsers = [...allMales, ...allFemales];
        } else {
            break; // No valid all-male or all-female groups can be formed
        }
    }

    return { groups, ungroupedUsers: remainingUsers };
}




function toRad(deg) {
    return deg * (Math.PI / 180);
}

function calculateDistance(loc1, loc2) {
    const [lon1, lat1] = loc1.coordinates;
    const [lon2, lat2] = loc2.coordinates;

    const R = 6371; // Radius of Earth in km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}


function groupUsersByHobby(users) {
    const groupedUsers = [];

    while (users.length) {
        let user = users.shift();
        let group = [user];
        let commonHobbies = new Set(user.hobbies.flatMap(hobby => hobby.split(/\s*&\s*|,\s*/)));

        for (let i = users.length - 1; i >= 0; i--) {
            let otherUser = users[i];
            let otherHobbies = new Set(otherUser.hobbies.flatMap(hobby => hobby.split(/\s*&\s*|,\s*/)));
            let sharedHobbies = [...commonHobbies].filter(hobby => otherHobbies.has(hobby));
            
            if (sharedHobbies.length > 0) {
                group.push(users.splice(i, 1)[0]);
                commonHobbies = new Set(sharedHobbies);
            }
        }
        
        if (group.length > 1) groupedUsers.push(group);
    }
    return groupedUsers;
}

// Added
function groupUsersByMealPreference(users) {
    const groups = [];
    while (users.length) {
        const user = users.shift();
        const group = [user];
        for (let i = users.length - 1; i >= 0; i--) {
            if (
                (user.mealPreference === "Non-Vegetarian" && ["Non-Vegetarian", "Any"].includes(users[i].mealPreference)) ||
                (user.mealPreference === "Vegetarian" && ["Vegetarian", "Any"].includes(users[i].mealPreference))
            ) {
                group.push(users.splice(i, 1)[0]);
            }
        }
        if (group.length > 1) groups.push(group);
    }
    return groups;
}


function groupUsersByVenuePreference(users) {
    const groups = [];
    while (users.length) {
        const user = users.shift();
        const group = [user];
        for (let i = users.length - 1; i >= 0; i--) {
            if (user.venuePreference === users[i].venuePreference) {
                group.push(users.splice(i, 1)[0]);
            }
        }
        if (group.length > 1) groups.push(group);
    }
    return groups;
}


function groupUsersByBudget(users) {
    const groups = [];

    while (users.length) {
        const user = users.shift();
        const group = [user];

        for (let i = users.length - 1; i >= 0; i--) {
            if (
                (user.budget === "₹" && users[i].budget === "₹") ||
                (user.budget === "₹₹" && ["₹₹", "₹₹₹"].includes(users[i].budget)) ||
                (user.budget === "₹₹₹" && users[i].budget === "₹₹₹")
            ) {
                group.push(users.splice(i, 1)[0]);
            }
        }

        if (group.length > 1) groups.push(group);
    }
    return groups;
}


module.exports = {
    groupUsersByLocation,
    groupUsersByAge,
    balanceGender,
    calculateDistance,
    groupUsersByHobby, 
    groupUsersByMealPreference, 
    groupUsersByVenuePreference,
    groupUsersByBudget
}