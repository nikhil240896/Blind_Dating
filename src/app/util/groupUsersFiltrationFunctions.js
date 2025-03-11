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

// function balanceGender(users) {
//     const males = users.filter(user => user.gender === "Male");
//     const females = users.filter(user => user.gender === "Female");

//     let groups = [];

//     // Step 1: Create groups of exactly 6
//     while (males.length >= 3 && females.length >= 3) {
//         groups.push(males.splice(0, 3).concat(females.splice(0, 3)));
//     }

//     while (males.length >= 4 && females.length >= 2) {
//         groups.push(males.splice(0, 4).concat(females.splice(0, 2)));
//     }

//     // while (males.length >= 2 && females.length >= 4) {
//     //     groups.push(males.splice(0, 2).concat(females.splice(0, 4)));
//     // }

//     let remainingUsers = [...males, ...females];

//     // Step 2: Extend existing groups to 7 or 8 if possible
//     for (let group of groups) {
//         while (group.length < 8 && remainingUsers.length > 0) {
//             let userToAdd = remainingUsers.shift();
//             let tempGroup = [...group, userToAdd];

//             const maleCount = tempGroup.filter(u => u.gender === "Male").length;
//             const femaleCount = tempGroup.filter(u => u.gender === "Female").length;

//             if (maleCount >= 3 && femaleCount >= 3) {
//                 group.push(userToAdd);
//             } else {
//                 remainingUsers.push(userToAdd); // Put back if conditions not met
//             }
//         }
//     }

//     return { groups, ungroupedUsers: remainingUsers };
// }



// 5 (not creating 7 group member)

// function balanceGender(users) {
//     let males = users.filter(user => user.gender === "Male");
//     let females = users.filter(user => user.gender === "Female");

//     let groups = [];

//     // Step 1: Create groups of 6 (allowed distributions: 3M-3F, 4M-2F)
//     while (males.length >= 3 && females.length >= 3) {
//         groups.push(males.splice(0, 3).concat(females.splice(0, 3)));
//     }

//     while (males.length >= 4 && females.length >= 2) {
//         groups.push(males.splice(0, 4).concat(females.splice(0, 2)));
//     }

//     let remainingUsers = [...males, ...females];

//     // Step 2: Extend some groups to 7 before going to 8
//     for (let group of groups) {
//         if (group.length === 6 && remainingUsers.length > 0) {
//             let userToAdd = remainingUsers.shift();
//             let tempGroup = [...group, userToAdd];

//             const maleCount = tempGroup.filter(u => u.gender === "Male").length;
//             const femaleCount = tempGroup.filter(u => u.gender === "Female").length;

//             if (maleCount >= 3 && femaleCount >= 3) {
//                 group.push(userToAdd); // Allow group size 7
//             } else {
//                 remainingUsers.push(userToAdd); // Put back if balance is off
//             }
//         }
//     }

//     // Step 3: Extend some groups to 8
//     for (let group of groups) {
//         if (group.length === 7 && remainingUsers.length > 0) {
//             let userToAdd = remainingUsers.shift();
//             let tempGroup = [...group, userToAdd];

//             const maleCount = tempGroup.filter(u => u.gender === "Male").length;
//             const femaleCount = tempGroup.filter(u => u.gender === "Female").length;

//             if (maleCount === 4 || maleCount === 5) {
//                 group.push(userToAdd); // Allow group size 8
//             } else {
//                 remainingUsers.push(userToAdd); // Put back if balance is off
//             }
//         }
//     }

//     return { groups, ungroupedUsers: remainingUsers };
// }


// 6

// function balanceGender(users) {
//     let males = users.filter(user => user.gender === "Male");
//     let females = users.filter(user => user.gender === "Female");

//     let groups = [];

//     // Step 1: Create groups of 6 (allowed distributions: 3M-3F, 4M-2F, 2M-4F)
//     while (males.length >= 3 && females.length >= 3) {
//         groups.push(males.splice(0, 3).concat(females.splice(0, 3)));
//     }

//     while (males.length >= 4 && females.length >= 2) {
//         groups.push(males.splice(0, 4).concat(females.splice(0, 2)));
//     }

//     while (males.length >= 2 && females.length >= 4) {
//         groups.push(males.splice(0, 2).concat(females.splice(0, 4)));
//     }

//     let remainingUsers = [...males, ...females];

//     // Step 2: Extend some groups to 7
//     for (let group of groups) {
//         if (group.length === 6 && remainingUsers.length > 0) {
//             let userToAdd = remainingUsers.shift();
//             let tempGroup = [...group, userToAdd];

//             const maleCount = tempGroup.filter(u => u.gender === "Male").length;
//             const femaleCount = tempGroup.filter(u => u.gender === "Female").length;

//             // For a group of 7, we allow either (3M-4F) or (4M-3F)
//             if ((maleCount === 3 && femaleCount === 4) || (maleCount === 4 && femaleCount === 3)) {
//                 group.push(userToAdd); // Allow group size 7
//                 continue; // Move to the next group
//             } else {
//                 remainingUsers.push(userToAdd); // Put back if balance is off
//             }
//         }
//     }

//     // Step 3: Extend some groups to 8
//     for (let group of groups) {
//         if (group.length === 7 && remainingUsers.length > 0) {
//             let userToAdd = remainingUsers.shift();
//             let tempGroup = [...group, userToAdd];

//             const maleCount = tempGroup.filter(u => u.gender === "Male").length;
//             const femaleCount = tempGroup.filter(u => u.gender === "Female").length;

//             // For a group of 8, we allow either (4M-4F) or (5M-3F)
//             if ((maleCount === 4 && femaleCount === 4) || (maleCount === 5 && femaleCount === 3)) {
//                 group.push(userToAdd); // Allow group size 8
//             } else {
//                 remainingUsers.push(userToAdd); // Put back if balance is off
//             }
//         }
//     }

//     return { groups, ungroupedUsers: remainingUsers };
// }


// 7 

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


// function groupUsersByHobby(users) {
//     const commonHobbies = users.reduce((acc, user) => acc.filter(hobby => user.hobbies.includes(hobby)), users[0].hobbies);
//     return commonHobbies.length ? [users] : [];
// }



// function groupUsersByHobby(users) {
//     const groupedUsers = [];

//     while (users.length) {
//         let user = users.shift();
//         let group = [user];
//         let commonHobbies = new Set(user.hobbies);

//         for (let i = users.length - 1; i >= 0; i--) {
//             let otherUser = users[i];
//             let sharedHobbies = otherUser.hobbies.filter(hobby => commonHobbies.has(hobby));
            
//             if (sharedHobbies.length > 0) {
//                 group.push(users.splice(i, 1)[0]);
//                 commonHobbies = new Set(sharedHobbies);
//             }
//         }
        
//         if (group.length > 1) groupedUsers.push(group);
//     }
//     return groupedUsers;
// }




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

// ADDED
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


// function groupUsersByVenuePreference(users) {
//     const groups = [];
    
//     while (users.length) {
//         const user = users.shift(); // Take the first user
//         const group = [user];

//         // Filter out users with the same venuePreference
//         const sameVenueUsers = users.filter(u => u.venuePreference === user.venuePreference);
        
//         // Add them to the group and remove them from the users list
//         sameVenueUsers.forEach(u => {
//             group.push(u);
//             users.splice(users.indexOf(u), 1); // Remove from main users list
//         });

//         if (group.length > 1) groups.push(group);
//     }

//     return groups;
// }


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