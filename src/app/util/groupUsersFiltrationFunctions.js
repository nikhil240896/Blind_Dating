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


// function balanceGender(users) {
//     const males = users.filter(user => user.gender === "Male");
//     const females = users.filter(user => user.gender === "Female");

//     if (users.length === 6) {
//         if ([3, 4].includes(males.length) && [3, 2].includes(females.length)) return users;
//         if ([3, 4].includes(females.length) && [3, 2].includes(males.length)) return users;
//     } else if (users.length > 6) {
//         if (males.length >= 3 && females.length >= 3) return users;
//     }

//     return null;
// }


// 2

// function balanceGender(users) {
//     const males = users.filter(user => user.gender === "Male");
//     const females = users.filter(user => user.gender === "Female");

//     let possibleGroups = [];

//     // Prioritize 6-member groups first
//     const validCombinations = [
//         { males: 3, females: 3 },
//         { males: 4, females: 2 },
//         { males: 2, females: 4 }
//     ];

//     for (const combination of validCombinations) {
//         if (males.length >= combination.males && females.length >= combination.females) {
//             possibleGroups.push([
//                 ...males.slice(0, combination.males),
//                 ...females.slice(0, combination.females)
//             ]);
//         }
//     }

//     // If 6-member groups are not possible, try for an 8-member group
//     if (possibleGroups.length === 0 && males.length >= 3 && females.length >= 3) {
//         possibleGroups.push([
//             ...males.slice(0, 4),
//             ...females.slice(0, 4)
//         ]);
//     }

//     return possibleGroups.length ? possibleGroups[0] : null;
// }


// 3 (Working for 8)

// function balanceGender(users) {
//     const males = users.filter(user => user.gender === "Male");
//     const females = users.filter(user => user.gender === "Female");

//     let finalGroup = null;

//     // Step 1: Try forming a valid 6-member group first
//     const validCombinations = [
//         { males: 3, females: 3 },
//         { males: 4, females: 2 },
//         { males: 2, females: 4 }
//     ];

//     for (const combo of validCombinations) {
//         if (males.length >= combo.males && females.length >= combo.females) {
//             finalGroup = [
//                 ...males.slice(0, combo.males),
//                 ...females.slice(0, combo.females)
//             ];
//             break; // Stop once we find a valid 6-member group
//         }
//     }

//     if (!finalGroup) return null; // If no valid 6-member group found, return null

//     // Step 2: Try extending the group to 7 or 8 while keeping at least 3 males & 3 females
//     for (let newSize = 7; newSize <= 8; newSize++) {
//         const remainingUsers = users.filter(user => !finalGroup.includes(user));

//         for (const user of remainingUsers) {
//             const tempGroup = [...finalGroup, user];

//             const maleCount = tempGroup.filter(u => u.gender === "Male").length;
//             const femaleCount = tempGroup.filter(u => u.gender === "Female").length;

//             if (maleCount >= 3 && femaleCount >= 3 && tempGroup.length <= 8) {
//                 finalGroup = tempGroup;
//             }
//         }
//     }

//     return finalGroup;
// }


// 4

function balanceGender(users) {
    const males = users.filter(user => user.gender === "Male");
    const females = users.filter(user => user.gender === "Female");

    let groups = [];

    // Step 1: Create groups of exactly 6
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

    // Step 2: Extend existing groups to 7 or 8 if possible
    for (let group of groups) {
        while (group.length < 8 && remainingUsers.length > 0) {
            let userToAdd = remainingUsers.shift();
            let tempGroup = [...group, userToAdd];

            const maleCount = tempGroup.filter(u => u.gender === "Male").length;
            const femaleCount = tempGroup.filter(u => u.gender === "Female").length;

            if (maleCount >= 3 && femaleCount >= 3) {
                group.push(userToAdd);
            } else {
                remainingUsers.push(userToAdd); // Put back if conditions not met
            }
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
    const commonHobbies = users.reduce((acc, user) => acc.filter(hobby => user.hobbies.includes(hobby)), users[0].hobbies);
    return commonHobbies.length ? [users] : [];
}

module.exports = {
    groupUsersByLocation,
    groupUsersByAge,
    balanceGender,
    calculateDistance,
    groupUsersByHobby
}