const { Group } = require('../model/groupusers.model');
const { User } = require('../../../../user/Registration/models/user.model');
const { Restaurant } = require('../../../../admin/restaurant/login_restaurant/model/restaurant.model');
const { Booking } = require('../../../../user/restaurant_booking/model/booking.model');
const { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew } = require('../../../../../util/getNextWednesday');
const { findNearbyRestaurants } = require('../../../../../util/findNearbyRestaurants')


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




// const groupUsers = async () => {
//     console.log("==========================>>>>>>>>>>>>>>>>>>>>")
//     const approvedBookings = await Booking.find({ status: "accepted", grouped: false }).populate("userId");
//     //console.log("=============== Ran after 1 min ===================", approvedBookings)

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
//         let males = users.filter((user) => user.gender === "Male");
//         let females = users.filter((user) => user.gender === "Female");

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
//             await Group.create({ restaurantId, users: tempGroup.map((u) => u._id), size: groupSize, meetingDate : getNextWednesday()}); // getNextWednesday

//             // Mark these users as grouped
//             await Booking.updateMany(
//                 { userId: { $in: tempGroup.map((u) => u._id) }, restaurantId },
//                 { $set: { grouped: true } }
//             );

//             createdGroups++;
//             console.log(`Created group ${createdGroups} of ${groupSize} at restaurant ${restaurantId}`);
//         }

//         if (createdGroups === 0) {
//             console.log(`No valid groups could be formed for restaurant ${restaurantId}`);
//         }
//     }
// };




// const groupUsers = async () => {
//     const approvedBookings = await Booking.find({ status: "accepted", grouped: false }).populate("userId");

//     const restaurantGroups = {};

//     // Group users by restaurant
//     approvedBookings.forEach((booking) => {
//         if (!restaurantGroups[booking.restaurantId]) {
//             restaurantGroups[booking.restaurantId] = [];
//         }
//         restaurantGroups[booking.restaurantId].push(booking.userId);
//     });

//     let ungroupedUsers = []; // Store ungrouped users for reassignment

//     for (const [restaurantId, users] of Object.entries(restaurantGroups)) {
//         if (users.length < 6) {
//             ungroupedUsers.push(...users); // Store ungrouped users for reassignment
//             continue;
//         }

//         // Group size is always 6
//         const groupSize = 6;

//         // Separate users by gender
//         let males = users.filter((user) => user.gender === "Male");
//         let females = users.filter((user) => user.gender === "Female");

//         let createdGroups = 0;

//         while (males.length >= 3 && females.length >= 3) {
//             let tempGroup = [];

//             // Pick 3 males and 3 females
//             for (let i = 0; i < 3; i++) {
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
//             if (maxAge - minAge > 3) continue; // Skip if age difference > 2 years

//             // Create a new group
//             await Group.create({ 
//                 restaurantId, 
//                 users: tempGroup.map((u) => u._id), 
//                 size: groupSize, 
//                 meetingDate: getNextWednesday()
//             });

//             // Mark these users as grouped
//             await Booking.updateMany(
//                 { userId: { $in: tempGroup.map((u) => u._id) }, restaurantId },
//                 { $set: { grouped: true } }
//             );

//             createdGroups++;
//             console.log(`Created group ${createdGroups} of ${groupSize} at restaurant ${restaurantId}`);
//         }

//         // Add leftover users who couldn't form a group
//         ungroupedUsers.push(...males, ...females);
//     }

//     // Now reassign ungrouped users to nearby restaurants
//     if (ungroupedUsers.length > 0) {
//         console.log(`Reassigning ${ungroupedUsers.length} ungrouped users to nearby restaurants...`);

//         let reassignedUsers = new Set();

//         for (let user of ungroupedUsers) {
//             if (reassignedUsers.has(user._id)) continue; // Skip if already reassigned

//             // Find nearby restaurants (implement this function based on location data)
//             let nearbyRestaurants = await findNearbyRestaurants(user.location, 2);

//             for (let restaurant of nearbyRestaurants) {
//                 // Check if any existing group at this restaurant has space
//                 let existingGroup = await Group.findOne({ 
//                     restaurantId: restaurant._id, 
//                     size: 6, 
//                     users: { $size: { $lt: 6 } } // Find a group with space
//                 });

//                 if (existingGroup) {
//                     existingGroup.users.push(user._id);
//                     await existingGroup.save();
//                     await Booking.updateOne({ userId: user._id }, { $set: { grouped: true, restaurantId: restaurant._id } });
//                     reassignedUsers.add(user._id);
//                     console.log(`User ${user._id} reassigned to existing group at restaurant ${restaurant._id}`);
//                     break;
//                 }
//             }

//             // If no existing group found, attempt to create a new group with other ungrouped users
//             if (!reassignedUsers.has(user._id)) {
//                 let potentialGroup = [user];

//                 for (let otherUser of ungroupedUsers) {
//                     if (otherUser._id !== user._id && !reassignedUsers.has(otherUser._id) && potentialGroup.length < 6) {
//                         // Ensure gender balance
//                         let maleCount = potentialGroup.filter(u => u.gender === "Male").length;
//                         let femaleCount = potentialGroup.filter(u => u.gender === "Female").length;

//                         if (otherUser.gender === "Male" && maleCount < 3) {
//                             potentialGroup.push(otherUser);
//                         } else if (otherUser.gender === "Female" && femaleCount < 3) {
//                             potentialGroup.push(otherUser);
//                         }
//                     }
//                 }

//                 if (potentialGroup.length === 6) {
//                     await Group.create({ 
//                         restaurantId: nearbyRestaurants[0]._id, 
//                         users: potentialGroup.map((u) => u._id), 
//                         size: 6, 
//                         meetingDate: getNextWednesday()
//                     });

//                     await Booking.updateMany(
//                         { userId: { $in: potentialGroup.map((u) => u._id) } },
//                         { $set: { grouped: true, restaurantId: nearbyRestaurants[0]._id } }
//                     );

//                     potentialGroup.forEach(u => reassignedUsers.add(u._id));
//                     console.log(`Created new reassigned group at restaurant ${nearbyRestaurants[0]._id}`);
//                 }
//             }
//         }
//     }
// };



// const groupUsers = async () => {
//    try {


//        const approvedBookings = await Booking.find({ status: "accepted", grouped: false }).populate("userId");
//        console.log("====================inside the controller =========>>>>>>>>>>>>>>", approvedBookings.length)

//      const restaurantGroups = {};

//      // Group users by restaurant
//      approvedBookings.forEach((booking) => {
//          if (!restaurantGroups[booking.restaurantId]) {
//              restaurantGroups[booking.restaurantId] = [];
//          }
//          restaurantGroups[booking.restaurantId].push(booking.userId);
//      });

//      let ungroupedUsers = []; // Store ungrouped users for reassignment

//      for (const [restaurantId, users] of Object.entries(restaurantGroups)) {
//          if (users.length < 6) {
//              ungroupedUsers.push(...users); // Store ungrouped users for reassignment
//              continue;
//          }

//          // Separate users by gender
//          let males = users.filter((user) => user.gender === "Male");
//          let females = users.filter((user) => user.gender === "Female");

//          let createdGroups = 0;

//          // First, create groups of exactly 6 members
//          while (males.length >= 3 && females.length >= 3) {
//              let tempGroup = [];

//              // Pick 3 males and 3 females
//              for (let i = 0; i < 3; i++) {
//                  tempGroup.push(males.shift());
//                  tempGroup.push(females.shift());
//              }

//              // Ensure at least one common hobby among all members
//              const commonHobbies = tempGroup.reduce((acc, user) => acc.filter((h) => user.hobbies.includes(h)), tempGroup[0].hobbies);
//              if (commonHobbies.length === 0) continue; // Skip if no common hobby

//              // Ensure age difference is within 2 years
//              const ages = tempGroup.map((u) => Number(u.yourAge));
//              const minAge = Math.min(...ages);
//              const maxAge = Math.max(...ages);
//              if (maxAge - minAge > 3) continue; // Skip if age difference > 3 years

//              // Create a new group
//              await Group.create({ 
//                  restaurantId, 
//                  users: tempGroup.map((u) => u._id), 
//                  size: 6, 
//                  meetingDate: getNextWednesday()
//              });

//              // Mark these users as grouped
//              await Booking.updateMany(
//                  { userId: { $in: tempGroup.map((u) => u._id) }, restaurantId },
//                  { $set: { grouped: true } }
//              );

//             await Booking.bulkWrite(bulkUpdates);

//              createdGroups++;
//              console.log(`Created group ${createdGroups} of 6 at restaurant ${restaurantId}`);
//          }

//          // Assign leftover users to an expanded table (max size 8)
//          let remainingUsers = [...males, ...females];

//          if (remainingUsers.length >= 2) {
//              let tempGroup = [...users]; // Copy existing group users

//              while (remainingUsers.length > 0 && tempGroup.length < 8) {
//                  const newUser = remainingUsers.shift();

//                  // Ensure the new user matches existing group's hobbies
//                  const commonHobbies = tempGroup.reduce((acc, user) => acc.filter((h) => newUser.hobbies.includes(h)), tempGroup[0].hobbies);
//                  if (commonHobbies.length === 0) continue; // Skip if no common hobby

//                  // Ensure the new user fits within the age difference range
//                  const ages = [...tempGroup, newUser].map((u) => u.age);
//                  const minAge = Math.min(...ages);
//                  const maxAge = Math.max(...ages);
//                  if (maxAge - minAge > 3) continue; // Skip if age difference > 2 years

//                  // Ensure the gender balance is maintained
//                  let maleCount = tempGroup.filter(u => u.gender === "Male").length;
//                  let femaleCount = tempGroup.filter(u => u.gender === "Female").length;

//                  if (newUser.gender === "Male" && maleCount < 3) {
//                      tempGroup.push(newUser);
//                  } else if (newUser.gender === "Female" && femaleCount < 3) {
//                      tempGroup.push(newUser);
//                  } else {
//                      continue; // Skip if gender balance would be violated
//                  }
//              }

//              if (tempGroup.length >= 6) {
//                  await Group.create({ 
//                      restaurantId, 
//                      users: tempGroup.map((u) => u._id), 
//                      size: tempGroup.length, 
//                      meetingDate: getNextWednesday()
//                  });

//                  await Booking.updateMany(
//                      { userId: { $in: tempGroup.map((u) => u._id) } },
//                      { $set: { grouped: true, restaurantId } }
//                  );

//                  console.log(`Created expanded group of ${tempGroup.length} at restaurant ${restaurantId}`);
//              } else {
//                  // If conditions aren't met, store users for reassignment
//                  ungroupedUsers.push(...tempGroup);
//              }
//          }
//      }

//      // Now reassign ungrouped users to nearby restaurants
//      if (ungroupedUsers.length > 0) {
//          console.log(`Reassigning ${ungroupedUsers.length} ungrouped users to nearby restaurants...`);

//          let reassignedUsers = new Set();

//          for (let user of ungroupedUsers) {
//              if (reassignedUsers.has(user._id)) continue; // Skip if already reassigned

//              // Find nearby restaurants (implement this function based on location data)
//              let nearbyRestaurants = await findNearbyRestaurants(user.location, 2);

//              for (let restaurant of nearbyRestaurants) {
//                  // Check if any existing group at this restaurant has space
//                  let existingGroup = await Group.findOne({ 
//                      restaurantId: restaurant._id, 
//                      size: { $lte: 6 }, // Find a group with space
//                  });

//                  if (existingGroup) {
//                      // Check if unassigned user matches the existing group’s criteria
//                      const commonHobbies = existingGroup.users.reduce((acc, u) => acc.filter((h) => user.hobbies.includes(h)), existingGroup.users[0].hobbies);
//                      if (commonHobbies.length === 0) continue; // Skip if no common hobby

//                      const ages = [...existingGroup.users, user].map((u) => u.age);
//                      const minAge = Math.min(...ages);
//                      const maxAge = Math.max(...ages);
//                      if (maxAge - minAge > 3) continue; // Skip if age difference > 2 years

//                      let maleCount = existingGroup.users.filter(u => u.gender === "Male").length;
//                      let femaleCount = existingGroup.users.filter(u => u.gender === "Female").length;

//                      if (user.gender === "Male" && maleCount < 3) {
//                          existingGroup.users.push(user._id);
//                          existingGroup.size += 1;
//                          await existingGroup.save();
//                          await Booking.updateOne({ userId: user._id }, { $set: { grouped: true, restaurantId: restaurant._id } });
//                          reassignedUsers.add(user._id);
//                          console.log(`User ${user._id} reassigned to existing group at restaurant ${restaurant._id}`);
//                          break;
//                      } else if (user.gender === "Female" && femaleCount < 3) {
//                          existingGroup.users.push(user._id);
//                          existingGroup.size += 1;
//                          await existingGroup.save();
//                          await Booking.updateOne({ userId: user._id }, { $set: { grouped: true, restaurantId: restaurant._id } });
//                          reassignedUsers.add(user._id);
//                          console.log(`User ${user._id} reassigned to existing group at restaurant ${restaurant._id}`);
//                          break;
//                      }
//                  }
//              }

//              // If no existing group found, attempt to create a new group with other ungrouped users
//              if (!reassignedUsers.has(user._id)) {
//                  let potentialGroup = [user];

//                  for (let otherUser of ungroupedUsers) {
//                      if (otherUser._id !== user._id && !reassignedUsers.has(otherUser._id) && potentialGroup.length < 6) {
//                          // Ensure gender balance
//                          let maleCount = potentialGroup.filter(u => u.gender === "Male").length;
//                          let femaleCount = potentialGroup.filter(u => u.gender === "Female").length;

//                          if (otherUser.gender === "Male" && maleCount < 3) {
//                              potentialGroup.push(otherUser);
//                          } else if (otherUser.gender === "Female" && femaleCount < 3) {
//                              potentialGroup.push(otherUser);
//                          }
//                      }
//                  }

//                  if (potentialGroup.length === 6) {
//                      await Group.create({ 
//                          restaurantId: nearbyRestaurants[0]._id, 
//                          users: potentialGroup.map((u) => u._id), 
//                          size: 6, 
//                          meetingDate: getNextWednesday()
//                      });

//                      await Booking.updateMany(
//                          { userId: { $in: potentialGroup.map((u) => u._id) } },
//                          { $set: { grouped: true, restaurantId: nearbyRestaurants[0]._id } }
//                      );

//                      potentialGroup.forEach(u => reassignedUsers.add(u._id));
//                      console.log(`Created new reassigned group at restaurant ${nearbyRestaurants[0]._id}`);
//                  }
//              }
//          }
//      }
//    } catch (error) {
//     console.log("An error occurred =======", error.message)
//    }
// };


// const groupUsers = async () => {
//     try {
//         const approvedBookings = await Booking.aggregate([
//             { $match: { status: "accepted", grouped: false } },
//             { $lookup: { from: "users", localField: "userId", foreignField: "_id", as: "userDetails" } },
//             { $unwind: "$userDetails" },
//             { $group: { 
//                 _id: "$restaurantId", 
//                 users: { $push: "$userDetails" } 
//             }}
//         ]);

//         console.log("====================inside the controller =========>>>>>>>>>>>>>>", approvedBookings.length);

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






// Last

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

//         const normalizeHobbies = (hobbies) => {

//             if (Array.isArray(hobbies)) {
//                 return hobbies.map(hobby => hobby.toLowerCase().trim());
//             }

//             if (typeof hobbies === 'string') {
//                 return hobbies
//                     .toLowerCase() 
//                     .split('&')   
//                     .map(hobby => hobby.trim()); 
//             }

//             return [];
//         };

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
//                 const commonHobbies = tempGroup.reduce((acc, user) => {
//                     const userHobbies = normalizeHobbies(user.hobbies);
//                     return acc.filter(hobby => userHobbies.includes(hobby));
//                 }, normalizeHobbies(tempGroup[0].hobbies));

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
//                     const commonHobbies = tempGroup.reduce((acc, user) => {
//                         const userHobbies = normalizeHobbies(user.hobbies);
//                         return acc.filter(hobby => userHobbies.includes(hobby));
//                     }, normalizeHobbies(tempGroup[0].hobbies));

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
//                         const commonHobbies = existingGroup.users.reduce((acc, u) => {
//                             const userHobbies = normalizeHobbies(user.hobbies);
//                             return acc.filter(hobby => userHobbies.includes(hobby));
//                         }, normalizeHobbies(existingGroup.users[0].hobbies));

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



const groupUsers = async () => {
    try {
        const approvedBookings = await Booking.aggregate([
            { $match: { status: "accepted", grouped: false } },
            { $lookup: { from: "users", localField: "userId", foreignField: "_id", as: "userDetails" } },
            { $unwind: "$userDetails" },
            {
                $group: {
                    _id: "$restaurantId",
                    users: { $push: "$userDetails" }
                }
            }
        ]);

        console.log("====================inside the controller =========>>>>>>>>>>>>>>", approvedBookings);

        let ungroupedUsers = [];
        let bulkGroupOperations = [];
        let bulkBookingUpdates = [];

        const normalizeHobbies = (hobbies) => {
            if (!hobbies) return [];
            if (Array.isArray(hobbies)) {
                return hobbies.map(hobby => hobby.toLowerCase().trim());
            }
            if (typeof hobbies === 'string') {
                return hobbies.split(/[,;&]/).map(hobby => hobby.toLowerCase().trim());
            }
            return [];
        };

        for (let restaurantGroup of approvedBookings) {
            const { _id: restaurantId, users } = restaurantGroup;

            if (users.length < 6) {
                ungroupedUsers.push(...users);
                continue;
            }

            let males = users.filter(user => user.gender === "Male");
            let females = users.filter(user => user.gender === "Female");

            while (males.length + females.length >= 6) {
                let tempGroup = [];

                // Try to pick the best combination for gender balance
                if (males.length >= 3 && females.length >= 3) {
                    tempGroup.push(...males.splice(0, 3), ...females.splice(0, 3));
                } else if (males.length >= 2 && females.length >= 4) {
                    tempGroup.push(...males.splice(0, 2), ...females.splice(0, 4));
                } else if (males.length >= 4 && females.length >= 2) {
                    tempGroup.push(...males.splice(0, 4), ...females.splice(0, 2));
                } else {
                    break; // Stop if we can't form a valid group
                }

                const commonHobbies = tempGroup.reduce((acc, user) => {
                    const userHobbies = normalizeHobbies(user.hobbies);
                    return acc.length === 0 ? userHobbies : acc.filter(hobby => userHobbies.includes(hobby));
                }, []);

                if (commonHobbies.length === 0) continue;

                // Ensure age difference within 2 years
                const ages = tempGroup.map(user => Number(user.yourAge));
                const ageDifference = Math.max(...ages) - Math.min(...ages);
                if (ageDifference > 3) continue;

                bulkGroupOperations.push({
                    insertOne: {
                        document: {
                            restaurantId,
                            users: tempGroup.map(u => u._id),
                            size: 6,
                            meetingDate: getNextWednesdayNew()
                        }
                    }
                });

                bulkBookingUpdates.push(...tempGroup.map(user => ({
                    updateOne: {
                        filter: { userId: user._id, restaurantId },
                        update: { $set: { grouped: true } }
                    }
                })));
            }

            let remainingUsers = [...males, ...females];
            if (remainingUsers.length >= 2) {
                let tempGroup = [...remainingUsers];

                while (remainingUsers.length > 0 && tempGroup.length < 8) {
                    const newUser = remainingUsers.shift();

                    const commonHobbies = tempGroup.reduce((acc, user) => {
                        const userHobbies = normalizeHobbies(user.hobbies);
                        return acc.length === 0 ? userHobbies : acc.filter(hobby => userHobbies.includes(hobby));
                    }, normalizeHobbies(newUser.hobbies));

                    if (commonHobbies.length === 0) continue;

                    const ages = [...tempGroup, newUser].map(u => u.yourAge);
                    const ageDifference = Math.max(...ages) - Math.min(...ages);
                    if (ageDifference > 3) continue;

                    let maleCount = tempGroup.filter(u => u.gender === "Male").length;
                    let femaleCount = tempGroup.filter(u => u.gender === "Female").length;

                    if (newUser.gender === "Male" && maleCount < 3) {
                        tempGroup.push(newUser);
                    } else if (newUser.gender === "Female" && femaleCount < 3) {
                        tempGroup.push(newUser);
                    }
                }

                if (tempGroup.length >= 6) {
                    bulkGroupOperations.push({
                        insertOne: {
                            document: {
                                restaurantId,
                                users: tempGroup.map(u => u._id),
                                size: tempGroup.length,
                                meetingDate: getNextWednesdayNew()
                            }
                        }
                    });

                    bulkBookingUpdates.push(...tempGroup.map(user => ({
                        updateOne: {
                            filter: { userId: user._id },
                            update: { $set: { grouped: true, restaurantId } }
                        }
                    })));
                } else {
                    ungroupedUsers.push(...tempGroup);
                }
            }
        }

        if (bulkGroupOperations.length > 0) {
            await Group.bulkWrite(bulkGroupOperations);
            console.log(`Created ${bulkGroupOperations.length} new groups`);
        }

        if (bulkBookingUpdates.length > 0) {
            await Booking.bulkWrite(bulkBookingUpdates);
            console.log(`Updated ${bulkBookingUpdates.length} bookings`);
        }
    } catch (error) {
        console.log("An error occurred hii =======", error.stack);
    }
};






module.exports = { groupUsers };