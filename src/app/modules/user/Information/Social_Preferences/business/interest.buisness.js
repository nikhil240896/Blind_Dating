const { msg } = require("../../../../../../config/message");
const { userInterest } = require("../model/interest.model");
const { isValid } = require("../../../../../middleware/validator.middleware");

const submitUserInterest = async (body, user) => {
  console.log("Received body:", body);

  if (!isValid(body)) {
    throw new Error(msg.INVALID_DATA);
  }

  const newUserInterest = new userInterest({
    ...body,
    userId: user._id,
  });

  const existingHobbies = await userInterest.findOne({ userId: user._id });
  if (existingHobbies) {
    return{
      message: msg.ALREADY_SUBMITTED,
      data:newUserInterest,
    }
  }

  await newUserInterest.save();

  return {
    success: true,
    message: msg.INTEREST_SUBMITTED_SUCCESSFULLY,
    data: newUserInterest,
  };
};


const getUserInterest = async (userId) => {
  if (!userId) {
    throw new Error("User not authenticated");
  }
  const userInterestData = await userInterest
    .findOne({ userId })
    .select("Diet Venue All_girls Budget _id");
  if (!userInterestData) {
    const error = new Error("User interest data not found");
    error.status = 404;
    throw error;
  }
  const { Diet, Venue, All_girls ,Budget, _id } = userInterestData;
  return {
    success: true,
    data: { Diet, Venue,All_girls, Budget, _id },
  };
};

const updateUserInterest = async (userId, body) => {
  // Validate if the provided data is correct
  if (!isValid(body)) {
    throw new Error(msg.INVALID_DATA);
  }

  // Find the existing user interest data
  const userInterestData = await userInterest.findOne({ userId });

  if (!userInterestData) {
    throw new Error("User interest data not found");
  }

  // Update the user interest data with the provided body
  userInterestData.Diet = body.Diet || userInterestData.Diet;
  userInterestData.Venue = body.Venue || userInterestData.Venue;
  userInterestData.All_girls = body.All_girls || userInterestData.All_girls;
  userInterestData.Budget = body.Budget || userInterestData.Budget;

  // Save the updated user interest data
  await userInterestData.save();

  return {
    success: true,
    message: msg.INTEREST_UPDATED_SUCCESSFULLY,
    data: userInterestData,
  };
};

const deleteUserInterest = async (user, query) => {
  // If no field is provided, delete the entire user interest data
  if (!query.field) {
    const deletionResult = await userInterest.deleteOne({ userId: user._id });

    if (deletionResult.deletedCount === 0) {
      throw new Error("User interest data not found");
    }

    return {
      msg: "User interest data deleted successfully",
    };
  }

  // If a field is provided, validate it
  if (!isValid(query.field)) throw new Error("Field is not valid"); // Validate if the field to delete is valid

  const fieldToDelete = query.field; // Get the field to delete (e.g., 'Diet', 'Venue', 'Budget')

  // Find the user's interest and update the specified field to null
  const updatedUserInterest = await userInterest.findOneAndUpdate(
    { userId: user._id },
    {
      $set: {
        [fieldToDelete]: null, // Dynamically set the field to null
      },
    },
    { new: true, upsert: true } // Ensure the document is created if it doesn't exist
  );

  // If no interest data is found, throw an error
  if (!updatedUserInterest) throw new Error("User interest data not found");

  return {
    msg: `${fieldToDelete} has been deleted successfully`, // Success message
    data: updatedUserInterest, // Return the updated data
  };
};

module.exports = {
  submitUserInterest,
  getUserInterest,
  updateUserInterest,
  deleteUserInterest,
};
