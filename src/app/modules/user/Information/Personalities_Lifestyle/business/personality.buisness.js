const { msg } = require("../../../../../../config/message");
const { Personality } = require("../model/personality.model");
const { isValid } = require("../../../../../middleware/validator.middleware");

const submitPersonality = async (body, user) => {

  if (Object.keys(body).length === 0) {
    return { message: "Please submit Your data" };
  }

  const existingHobbies = await Personality.findOne({ userId: user._id });

  if (existingHobbies) return { message: "You have already submitted your data" };

  const newUserInterest = new Personality({
    groupSetting: body.groupSetting,
    pets: body.pets, 
    outingFrequency: body.outingFrequency,
    weekendActivities: body.weekendActivities,
    userId: user._id,  //...body,
  });

  await newUserInterest.save();

  return {
    success: true,
    message: "User data submitted successfully",
    data: newUserInterest,
  };
};


const getPersonality = async (user) => {
  
  const userInterestData = await Personality
    .findOne({ userId : user._id })
    .select("groupSetting pets outingFrequency weekendActivities _id");

  if (!userInterestData) {
    return { message : "User interest data not found"};
  }

  return {
    success: true,
    data: userInterestData,
  };
};

const updatePersonality = async (user, body) => {

  // Find the existing user interest data
  const userInterestData = await Personality.findOne({ userId : user._id });

  if (!userInterestData) {
    return { message : "User interest data not found" };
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
    message: "Data updated successfully",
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
