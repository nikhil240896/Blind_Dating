const { msg } = require("../../../../../../config/message");
const { Hobbies } = require("../model/hobbies.model");
const { User } = require("../../../Registration/models/user.model");
const { isValid } = require("../../../../../middleware/validator.middleware");

// const submitHobbies = async (body, user) => {
//   console.log("Received body:", body);

//   if (!isValid(body)) {
//     throw new Error(msg.INVALID_DATA);
//   }
//   const newUserInterest = new Hobbies({
//     ...body,
//     userId: user._id,
//   });
//   const existingHobbies = await Hobbies.findOne({ userId: user._id });
//   if (existingHobbies) {
//     // throw new Error(msg.ALREADY_SUBMITTED);
//     return{
//       message: msg.ALREADY_SUBMITTED,
//       data:newUserInterest,
//     }
//   }
//   await newUserInterest.save();
//   return {
//     success: true,
//     message: msg.INTEREST_SUBMITTED_SUCCESSFULLY,
//     data: newUserInterest,
//   };
// };



const submitHobbies = async (body, user) => {
  console.log("Received body:", body);

  if (!isValid(body)) {
    throw new Error(msg.INVALID_DATA);
  }

  // Ensure hobbies, Movies, and Music are stored as arrays
  const formattedBody = {
    hobbies: Array.isArray(body.hobbies) ? body.hobbies : [body.hobbies].filter(Boolean),
    Movies: Array.isArray(body.Movies) ? body.Movies : [body.Movies].filter(Boolean),
    Music: Array.isArray(body.Music) ? body.Music : [body.Music].filter(Boolean),
    Cuisine:Array.isArray(body.Cuisine) ? body.Cuisine : [body.Cuisine].filter(Boolean),
    userId: user._id,
  };

  if(!formattedBody.hobbies || formattedBody.hobbies.length === 0) {
    return{
      message:"all field are required"
    }
  }

  const existingHobbies = await Hobbies.findOne({ userId: user._id });
  if (existingHobbies) {
    return {
      message: msg.ALREADY_SUBMITTED,
      data: existingHobbies,
    };
  }

  const newUserInterest = new Hobbies(formattedBody);

  const findUser = await User.findOne({ _id: user._id });
  findUser.hobbies = body.hobbies;

  const userInterestPromise =  newUserInterest.save();
  const saveUserPromise =  findUser.save();

  await Promise.all([userInterestPromise, saveUserPromise]);

  return {
    success: true,
    message: true,
    // message: msg.INTEREST_SUBMITTED_SUCCESSFULLY,
    // data: newUserInterest,
  };
};

module.exports = { submitHobbies };




const getHobbies = async (userId) => {
  if (!userId) {
    throw new Error("User not authenticated");
  }
  const userInterestData = await Hobbies.findOne({ userId }).select(
    "hobbies Movies Music Cuisine _id"
  );
  if (!userInterestData) {
    const error = new Error("User interest data not found");
    error.status = 404;
    throw error;
  }
  const { hobbies, Movies, Music, Cuisine, _id } = userInterestData;
  return {
    success: true,
    data: { hobbies, Movies, Music, Cuisine, _id },
  };
};

const updateHobbies = async (userId, body) => {
  // Validate if the provided data is correct
  if (!isValid(body)) {
    throw new Error(msg.INVALID_DATA);
  }

  // Find the existing user interest data
  const userInterestData = await Hobbies.findOne({ userId });

  if (!userInterestData) {
    throw new Error("User interest data not found");
  }

  // Update the user interest data with the provided body
  userInterestData.Hobbies = body.Hobbies || userInterestData.Hobbies;
  userInterestData.Movies = body.Movies || userInterestData.Movies;
  userInterestData.Music = body.Music || userInterestData.Music;
  userInterestData.Cuisine = body.Cuisine || userInterestData.Cuisine;

  // Save the updated user interest data
  await userInterestData.save();

  return {
    success: true,
    message: true,
    message: msg.INTEREST_UPDATED_SUCCESSFULLY,
    data: userInterestData,
  };
};

const deleteHobbies = async (user, query) => {
  // If no field is provided, delete the entire user interest data
  if (!query.field) {
    const deletionResult = await Hobbies.deleteOne({ userId: user._id });

    if (deletionResult.deletedCount === 0) {
      throw new Error("User interest data not found");
    }

    return {
      msg: "User interest data deleted successfully",
    };
  }
  if (!isValid(query.field)) throw new Error("Field is not valid");
  const fieldToDelete = query.field;
  const updatedUserInterest = await Hobbies.findOneAndUpdate(
    { userId: user._id },
    {
      $set: {
        [fieldToDelete]: null,
      },
    },
    { new: true, upsert: true }
  );
  if (!updatedUserInterest) throw new Error("User interest data not found");

  return {
    msg: `${fieldToDelete} has been deleted successfully`,
    data: updatedUserInterest,
  };
};

module.exports = {
  submitHobbies,
  getHobbies,
  updateHobbies,
  deleteHobbies,
};
