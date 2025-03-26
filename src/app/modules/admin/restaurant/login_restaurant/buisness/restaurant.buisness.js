const { msg } = require("../../../../../../config/message");
const { admin_Restaurant } = require("../model/restaurant.model");
const { Group } = require("../../groupusers/model/groupusers.model")
const { Booking } = require("../../../../user/restaurant_booking/model/booking.model");
const { RestaurantAssignment } = require("../../restaurantAssignment/model/restaurantAssignment.model");
const bcrypt = require("bcryptjs");
const { request } = require("express");
const { generateAuthToken } = require("../../../../../util/generate.token");
const { getFcmTokensForRestaurants } = require("../../../../../util/getFcmTokensForRestaurants");
const { sendFirebaseNotification } = require("../../../../../util/sendFirebaseNotification");
const { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew } = require("../../../../../util/getNextWednesday");
const { TrunkPage } = require("twilio/lib/rest/trunking/v1/trunk");

const createLoginId = async (Body, user) => {
  const { restaurantName, managerNumber, contactName, backupNumber, budgetRange, location, username, password, state, city, area, locality, street } = Body;

  if (!restaurantName || !location || !username || !password) {
    return { message: "All fields are required (restaurantName, location, username, password)." };
  }

  if (!location.type || location.type !== "Point" || !Array.isArray(location.coordinates) || location.coordinates.length !== 2) {
    return { message: "Invalid location format. Location should be in the format { type: 'Point', coordinates: [longitude, latitude] }." };
  }


  const existingRestaurant = await admin_Restaurant.findOne({
    username: username,
  });
  if (existingRestaurant) {
    return { message: "A restaurant with this username already exists." };
  }

  // const salt = await bcrypt.genSalt(10);
  // const hashedPassword = await bcrypt.hash(password, salt);

  const newRestaurant = new admin_Restaurant({
    userId: user._id,
    restaurantName: restaurantName,
    username: username,
    password: password,
    location: {
      type: "Point",
      coordinates: location.coordinates
    },
    managerNumber,
    contactName,
    backupNumber,
    budgetRange,
    state,
    city,
    area,
    locality,
  });

  await newRestaurant.save({ validateBeforeSave: false });

  return {
    message: "Restaurant login created successfully",
    restaurant: newRestaurant,
  };
};

const loginRestaurant = async (body) => {
  const { username, password, location } = body;

  if (!username || !password) return { message: "Both username and password are required." };

  if (!location) return { message: "Location is required." };

  const restaurant = await admin_Restaurant.findOne({ username: username });

  if (!restaurant) return { message: "No restaurant found with this username." };

  if (restaurant.password !== password) return { message: "Invalid username or password." }

  // Ensure location is properly set only if provided
  if (location && Array.isArray(location.coordinates) && location.coordinates.length === 2) {
    restaurant.location = {
      type: "Point",
      coordinates: location.coordinates,
    };
    await restaurant.save({ validateBeforeSave: false });
  }

  return {
    message: msg.success,
    token: await generateAuthToken(restaurant),
  }
}

const getRestaurantName = async (user, query) => {

  const obj = {};

  if (query.restaurantName) {
    obj.restaurantName = { $regex: query.restaurantName, $options: 'i' };
  }

  const restaurants = await admin_Restaurant.find({ ...obj, isDelete: false });

  if (!restaurants || restaurants.length === 0) {
    return { message: "No restaurants found." }
  }

  return restaurants;
};

const updateRestaurantName = async (user, body, params) => {

  const { restaurantName, location, newPassword, state, city, area, locality, street } = body;

  const restaurant = await admin_Restaurant.findById(params.id);

  if (!restaurant) {
    return { message: "Restaurant not found for this user." }
  }

  if (restaurantName) restaurant.restaurantName = restaurantName;
  if (location) restaurant.location = location;
  if (state) restaurant.state = state;
  if (city) restaurant.city = city;
  if (area) restaurant.area = area;
  if (locality) restaurant.locality = locality;


  if (newPassword) {
    // const salt = await bcrypt.genSalt(10);
    // const hashedPassword = await bcrypt.hash(newPassword, salt);
    restaurant.password = newPassword;
  }

  await restaurant.save({ validateBeforeSave: false });

  return {
    message: "Restaurant details updated successfully",
    restaurant: restaurant,
  };
};


const deleteRestaurant = async (user, params) => {
  const findRestaurant = await admin_Restaurant.findById(params.id);

  if (!findRestaurant) {
    return { message: "No rstaurant found." }
  }

  findRestaurant.isDelete = true;
  await findRestaurant.save({ validateBeforeSave: false });

  return {
    message: msg.success
  }

}



// Coded by Nikhil

const getPendingBookings = async (user) => {

  const pendingBookings = await RestaurantAssignment.find({ restaurantId: user._id, status: "Pending" }).sort({ createdAt: -1 });

  if (!pendingBookings || pendingBookings.length === 0) {
    return { message: "No pending bookings found." }
  }

  return {
    message: msg.success,
    data: pendingBookings,
  }
}

const getAcceptedBookings = async (user) => {

  const acceptedBookings = await RestaurantAssignment.find({ restaurantId: user._id, status: "Accept" }).sort({ createdAt: -1 });

  if (!acceptedBookings || acceptedBookings.length === 0) {
    return { message: "No accepted bookings found" };
  }

  return {
    message: msg.success,
    data: acceptedBookings
  }

}

const getRejectedBookings = async (user) => {

  const rejectBookings = await RestaurantAssignment.find({ restaurantId: user._id, status: "Reject" }).sort({ createdAt: -1 });

  if (!rejectBookings || rejectBookings.length === 0) {
    return { message: "No rejected bookings found." }
  }

  return {
    message: msg.success,
    data: rejectBookings,
  }
}

// const updateBooking = async (params, body, user) => {

//   const booking = await RestaurantAssignment.findById(params.id);

//   if (user._id.toString() !== booking.restaurantId.toString()) {
//     return { message: "You are not eligible to update this." };
//   }

//   if (!booking) {
//     return { message: "Booking not found." };
//   }

//   const groupDoc = await Group.findById(booking.groupId);

//   if (body.status === "Reject") {
//     booking.status = "Reject";

//     const currentDate = booking.meetingDate ? new Date(booking.meetingDate) : new Date();
//     const daysUntilNextWednesday = (3 - currentDate.getDay() + 7) % 7 || 7;
//     const nextWednesday = new Date(currentDate);
//     nextWednesday.setDate(currentDate.getDate() + daysUntilNextWednesday);

//     booking.meetingDate = nextWednesday;
//     const bookingPromise = booking.save();

//     if(groupDoc) {
//       groupDoc.meetingDate = nextWednesday;
//       groupDoc.groupAccepted = false;
//       const groupDocPromise = groupDoc.save();
//       await Promise.all([bookingPromise, groupDocPromise]);
//     } else {
//       await bookingPromise;
//     }

//   }

//   if (body.status === "Accept") {
//     booking.status = "Accept";
//     await booking.save();

//     // Reject all other assignments for the same group
//     const rejectPromise = RestaurantAssignment.updateMany(
//       { groupId: booking.groupId, _id: { $ne: booking._id } },
//       { $set: { status: "Reject" } }
//     );

//     groupDoc.groupAccepted = true;
//     const groupDocPromise =  groupDoc.save();

//     await Promise.all([rejectPromise, groupDocPromise]);
//   }

//   // Notify the user about the accepted booking
//   // await Notification.create({
//   //   userId: booking.userId,
//   //   restaurantId: booking.restaurantId,
//   //   message: 'Your booking has been accepted.',
//   // });

//   return {
//     message: msg.success,
//     data: "Booking data updated succefully.",
//   };
// };



const updateBooking = async (params, body, user) => {
  const booking = await RestaurantAssignment.findById(params.id);

  if (user._id.toString() !== booking.restaurantId.toString()) {
    return { message: "You are not eligible to update this." };
  }

  if (!booking) {
    return { message: "Booking not found." };
  }

  const groupDoc = await Group.findById(booking.groupId);

  const findNextWednesday = getNextWednesdayNew();
  const startOfDayNextWednesday = new Date(findNextWednesday.setHours(0, 0, 0, 0));

  // Update all users in the group with declined status
  const userBookings = await Booking.find({
    userId: { $in: groupDoc.users },
    meetingDate: {
      $gte: startOfDayNextWednesday,
      $lt: new Date(startOfDayNextWednesday).setDate(startOfDayNextWednesday.getDate() + 1) // Check only the date, not time
    }
  });

  const currentDate = booking.meetingDate ? new Date(booking.meetingDate) : new Date();
  const daysUntilNextWednesday = (3 - currentDate.getDay() + 7) % 7 || 7;
  const nextWednesday = new Date(currentDate);
  nextWednesday.setDate(currentDate.getDate() + daysUntilNextWednesday);

  if (body.status === "Reject") {
    booking.status = "Reject";

    booking.meetingDate = nextWednesday;
    const bookingPromise = booking.save();

    if (groupDoc) {
      groupDoc.meetingDate = nextWednesday;
      groupDoc.groupAccepted = false;
      const groupDocPromise = groupDoc.save();

      // Update all related bookings to 'Declined' status
      const declineBookingsPromises = userBookings.map(async (userBooking) => {
        userBooking.status = "declined";
        return userBooking.save();
      });

      await Promise.all([bookingPromise, groupDocPromise, ...declineBookingsPromises]);
    } else {
      await bookingPromise;
    }
  }

  if (body.status === "Accept") {

    const checkWhetherGroupAccepted = await RestaurantAssignment.findOne({ groupId: booking.groupId, status: "Accept" });

    if (checkWhetherGroupAccepted) return { message: "Group has already been accepted." };

    booking.status = "Accept";
    await booking.save();

    // Delete the RestaurantAssignment documents for the same group where status is "Pending"
    const deletePendingAssignmentsPromise = RestaurantAssignment.deleteMany(
      { groupId: booking.groupId, status: "Pending" }
    );

    groupDoc.groupAccepted = true;
    const groupDocPromise = groupDoc.save();

    // Update all related bookings to 'Accepted' status
    const acceptBookingsPromises = userBookings.map(async (userBooking) => {
      userBooking.status = "accepted";
      return userBooking.save();
    });

    await Promise.all([deletePendingAssignmentsPromise, groupDocPromise, ...acceptBookingsPromises]);
  }

  return {
    message: msg.success,
    data: "Booking data updated successfully.",
  };
};




// const updateConcludedMeetings = async (params, body, user) => {

//   const booking = await RestaurantAssignment.findById(params.id);

//   if (user._id.toString() !== booking.restaurantId.toString()) {
//     return { message: "You are not eligible to update this." };
//   }

//   if (!booking) {
//     return { message: "Booking not found." };
//   }

//   const groupDoc = await Group.findById(booking.groupId);

//   if (body.meetingConcluded === true) {
//     booking.meetingConcluded = true;
//     const bookingPromise = booking.save();

//     groupDoc.meetingConcluded = true;
//     const groupDocPromise = groupDoc.save();

//     await Promise.all([bookingPromise, groupDocPromise]);
//   }

//   return {
//     message: msg.success,
//     data: "Booking data updated succefully.",
//   };

// }



const updateConcludedMeetings = async (params, body, user) => {
  try {
    const booking = await RestaurantAssignment.findById(params.id);

    if (!booking) {
      return { message: "Booking not found." };
    }

    if (user._id.toString() !== booking.restaurantId.toString()) {
      return { message: "You are not eligible to update this." };
    }

    const groupDoc = await Group.findById(booking.groupId);
    if (!groupDoc) {
      return { message: "Group not found." };
    }

    if (body.meetingConcluded === true) {
      booking.meetingConcluded = true;
      const bookingPromise = booking.save();

      groupDoc.meetingConcluded = true;
      const groupDocPromise = groupDoc.save();

      // Extract only the date part (YYYY-MM-DD) for comparison
      const meetingDate = new Date(booking.meetingDate);
      meetingDate.setHours(0, 0, 0, 0);

      // Update all related bookings where userId matches users in the group and meetingDate (YYYY-MM-DD) matches
      const updateBookingsPromise = Booking.updateMany(
        {
          userId: { $in: groupDoc.users },
          meetingDate: {
            $gte: meetingDate,
            $lt: new Date(meetingDate.getTime() + 24 * 60 * 60 * 1000),
          },
        },
        { $set: { meetingConcluded: true } }
      );

      await Promise.all([bookingPromise, groupDocPromise, updateBookingsPromise]);
    }

    return {
      message: "Booking data updated successfully.",
      data: "All related bookings updated successfully.",
    };
  } catch (error) {
    console.error("Error updating concluded meetings:", error);
    return { message: "An error occurred while updating bookings." };
  }
};


const getMembersOfSingleGroup = async (params, user) => {

  const groupId = params.id; // .populate('users', 'userName firstName lastName occupation gender hobbies');
  const groupMembers = await Group.findOne({ _id: groupId }).populate('users', 'userName firstName lastName occupation gender hobbies mealPreference venuePreference');

  if (!groupMembers || groupMembers?.users?.length === 0) {
    return { message: "No memeber found." }
  }

  return {
    message: msg.success,
    data: groupMembers,
  }
}

const getUniqueCities = async () => {
  try {
    // const cities = await admin_Restaurant.aggregate([
    //   {
    //     $group: {
    //       _id: { $toLower: "$city" }, // Group by city, making it case-insensitive
    //     }
    //   },
    //   {
    //     $project: {
    //       _id: 0,
    //       city: { $toUpper: "$_id" } // Return the city in a standardized format (uppercase here)
    //     }
    //   }
    // ]);

    const cities = await admin_Restaurant.aggregate([
      {
        $group: {
          _id: { $toLower: "$city" }, // Group by city in lowercase (case-insensitive)
        }
      },
      {
        $project: {
          _id: 0,
          city: {
            $concat: [
              { $toUpper: { $substrCP: ["$_id", 0, 1] } }, // Capitalize the first character
              { $toLower: { $substrCP: ["$_id", 1, { $strLenCP: "$_id" }] } } // Convert the rest to lowercase
            ]
          }
        }
      },
      {
        $sort: { city: 1 } // Sort cities in ascending order
      }
    ]);

    return {
      message: msg.success,
      data: cities
    }; // Return the list of unique cities
  } catch (err) {
    console.error(err);
    return [];
  }
};


const getUniqueAreas = async (user, query) => {

  try {
    const areas = await admin_Restaurant.aggregate([
      {
        $match: { city: { $regex: query.city, $options: 'i' } }
      },
      {
        $group: {
          _id: { $toLower: "$area" }, // Group by area in lowercase (case-insensitive)
        }
      },
      {
        $project: {
          _id: 0,
          area: {
            $concat: [
              { $toUpper: { $substrCP: ["$_id", 0, 1] } }, // Capitalize the first character
              { $toLower: { $substrCP: ["$_id", 1, { $strLenCP: "$_id" }] } } // Convert the rest to lowercase
            ]
          }
        }
      },
      {
        $sort: { area: 1 } // Sort areas in ascending order
      }
    ]);

    return areas; // Return the list of formatted and sorted unique areas
  } catch (err) {
    console.error(err);
    return [];
  }

}


const filterRestaurant = async (user, body) => {

  const { city, area } = body;
  const obj = {};

  if (city) obj.city = { $regex: city, $options: 'i' };
  if (area) obj.area = { $regex: area, $options: 'i' };

  const restaurants = await admin_Restaurant.find({ ...obj, isDelete: false });

  if (!restaurants || restaurants.length === 0) {
    return { message: "No restaurants found." };
  }

  return {
    mesage: msg.success,
    data: restaurants
  };
};

const getGroupsByRestaurantId = async (user, params, body) => {
  const restaurantId = params.id; // restaurantId
  const status = body.status;

  const data = await RestaurantAssignment.find({ restaurantId: restaurantId, status: status })
    .populate("restaurantId", "restaurantName")
    .sort({ meetingDate: -1 });

  if (!data || data.length === 0) {
    return { message: "No data found." }
  }

  return {
    message: msg.success,
    data: data
  }
}

const sendGroupNotifications = async () => {
  try {
    // Fetch all groups that need notifications
    const groups = await Group.find({ groupAcceptedByRestaurant: false }).select("restaurantId");
    if (!groups.length) {
      return { message: "No groups found for notification." }
    }

    // Extract all restaurant IDs (including duplicates)
    const restaurantIds = groups.map(group => group.restaurantId);

    // Fetch FCM tokens for these restaurant IDs
    const fcmTokens = await getFcmTokensForRestaurants(restaurantIds);

    const title = "New Group Assigned";
    const body = "Your restaurant has been assigned a new group. Please review.";

    // Send notifications
    await sendFirebaseNotification(fcmTokens, title, body);
  } catch (error) {
    console.error("Error in sendGroupNotifications:", error.message);
    return {
      message: "An error occurred while sending notification.",
    }
  }
};

module.exports = {
  createLoginId,
  loginRestaurant,
  getRestaurantName,
  updateRestaurantName,
  deleteRestaurant,
  getPendingBookings,
  getAcceptedBookings,
  getRejectedBookings,
  updateBooking,
  updateConcludedMeetings,
  getMembersOfSingleGroup,
  getUniqueCities,
  getUniqueAreas,
  filterRestaurant,
  getGroupsByRestaurantId,
  sendGroupNotifications
};
