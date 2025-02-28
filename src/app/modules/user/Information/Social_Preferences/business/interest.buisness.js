const { msg } = require("../../../../../../config/message");
const { userInterest } = require("../model/interest.model");
const { User } = require("../../../Registration/models/user.model");
const { isValid } = require("../../../../../middleware/validator.middleware");

const submitUserInterest = async (body, user) => {
  console.log("Received body:", body);

  if (!isValid(body)) {
    return { messsage : "Please submit Your data"};
  }

  const newUserInterest = new userInterest({
    ...body,
    userId: user._id,
  });

  const existingHobbies = await userInterest.findOne({ userId: user._id });
  if (existingHobbies) {
    return{
      message: msg.ALREADY_SUBMITTED,
      data: existingHobbies,
    }
  }

  const findUser = await User.findById(user._id);
  if (!findUser) {
    return { message : "User not found"};
  }

  findUser.mealPreference = body.Diet;
  findUser.venuePreference = body.Venue;
  findUser.budget = body.Budget;

  const findUserPromise =  findUser.save({ validateBeforeSave: false });
  const newUserInterestPromise = newUserInterest.save();

  await Promise.all([findUserPromise, newUserInterestPromise]);

  return {
    success: true,
    message: "User interest data submitted successfully",
    data: newUserInterest,
  };
};


const getUserInterest = async (user) => {
  if (!user._id) {
    throw new Error("User not authenticated");
  }
  const userInterestData = await userInterest.findOne({ userId: user._id });
    
  if (!userInterestData) {
    return { message : "User interest data not found"};
  }

  return {
    success: true,
    data: userInterestData,
  };
};

const updateUserInterest = async (user, body) => {
  // Validate if the provided data is correct
  if (!isValid(body)) {
    return { messsage : "Please submit Your data"};
  }

  // Find the existing user interest data
  const userInterestData = await userInterest.findOne({ userId : user._id });

  if (!userInterestData) {
    return { message : "User interest data not found"};
  }

  // Update the user interest data with the provided body
  userInterestData.Diet = body.Diet || userInterestData.Diet;
  userInterestData.Venue = body.Venue || userInterestData.Venue;
  userInterestData.All_girls = body.All_girls || userInterestData.All_girls;
  userInterestData.Budget = body.Budget || userInterestData.Budget;

  const findUser = await User.findById(user._id);
  if (!findUser) {
    return { message : "User not found"};
  }

  findUser.mealPreference = body.Diet || findUser.mealPreference;
  findUser.venuePreference = body.Venue || findUser.venuePreference;
  findUser.budget = body.Budget || findUser.budget;

  const findUserUpdatePromise =  findUser.save({ validateBeforeSave: false });
  const userInterestUpdatePromise = userInterestData.save({ validateBeforeSave: false });

  await Promise.all([findUserUpdatePromise, userInterestUpdatePromise]);

  return {
    success: true,
    message: "You have successfully updated your data",
    data: userInterestData,
  };
};

const deleteUserInterest = async (user, query) => {
  // If no field is provided, delete the entire user interest data
  if (!query.field) {
    const deletionResult = await userInterest.deleteOne({ userId: user._id });

    if (deletionResult.deletedCount === 0) {
      return { message : "User interest data not found"};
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
