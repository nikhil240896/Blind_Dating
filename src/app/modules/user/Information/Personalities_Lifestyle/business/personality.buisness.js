const { msg } = require("../../../../../../config/message");
const { Personality } = require("../model/personality.model");
const { isValid } = require("../../../../../middleware/validator.middleware");

const submitPersonality = async (body, user) => {
  console.log("Received body:", body);

  if (!isValid(body)) {
    throw new Error(msg.INVALID_DATA);
  }

  const newUserInterest = new Personality({
    ...body,
    userId: user._id,
  });

  const existingHobbies = await Personality.findOne({ userId: user._id });
  if (existingHobbies) {
    // throw new Error(msg.ALREADY_SUBMITTED);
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


const getPersonality = async (userId) => {
  if (!userId) {
    throw new Error("User not authenticated");
  }
  const userInterestData = await Personality
    .findOne({ userId })
    .select("Group_Setting Pets You_go_out Spend_Weekends _id");
  if (!userInterestData) {
    const error = new Error("User interest data not found");
    error.status = 404;
    throw error;
  }
  const { Group_Setting,Pets,You_go_out,Spend_Weekends, _id } =userInterestData;
  return {
    success: true,
    data: { Group_Setting,Pets,You_go_out,Spend_Weekends, _id },
  };
};

const updatePersonality = async (userId, body) => {
  // Validate if the provided data is correct
  if (!isValid(body)) {
    throw new Error(msg.INVALID_DATA);
  }

  // Find the existing user interest data
  const userInterestData = await Personality.findOne({ userId });

  if (!userInterestData) {
    throw new Error("User interest data not found");
  }

  // Update the user interest data with the provided body
  userInterestData.Group_Setting = body.Group_Setting || userInterestData.Group_Setting;
  userInterestData.Pets = body.Pets || userInterestData.Pets;
  userInterestData.You_go_out = body.You_go_out || userInterestData.You_go_out;
  userInterestData.Spend_Weekends = body.Spend_Weekends || userInterestData.Spend_Weekends;

  // Save the updated user interest data
  await userInterestData.save();

  return {
    success: true,
    message: msg.INTEREST_UPDATED_SUCCESSFULLY,
    data: userInterestData,
  };
};

const deletePersonality = async (user, query) => {
  // If no field is provided, delete the entire user interest data
  if (!query.field) {
    const deletionResult = await Personality.deleteOne({ userId: user._id });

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
  const updatedUserInterest = await Personality.findOneAndUpdate(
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
  submitPersonality,
  getPersonality,
  updatePersonality,
  deletePersonality,
};
