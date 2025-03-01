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
//     return{
//       message: "You have already submitted your data",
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
    return { messsage : "Please submit Your data"};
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
    return { message:"Hobby is required"}
  }

  const existingHobbies = await Hobbies.findOne({ userId: user._id });
  
  if (existingHobbies) {
    return { message: "You have already submitted your data" };
  }

  const newUserInterest = new Hobbies(formattedBody);

  const findUser = await User.findOne({ _id: user._id });
  findUser.hobbies = body.hobbies;

  const userInterestPromise =  newUserInterest.save();
  const saveUserPromise =  findUser.save();

  await Promise.all([userInterestPromise, saveUserPromise]);

  return {
    success: true,
    message: "User interest data submitted successfully",
  };
};

module.exports = { submitHobbies };




const getHobbies = async (user) => {
  // if (!userId) {
  //   throw new Error("User not authenticated");
  // }
  const userInterestData = await Hobbies.findOne({ userId : user._id }).select(
    "hobbies Movies Music Cuisine _id"
  );
  if (!userInterestData) {
    return { message: "User hobbies not found" };
  }
  const { hobbies, Movies, Music, Cuisine, _id } = userInterestData;
  return {
    success: true,
    data: { hobbies, Movies, Music, Cuisine, _id },
  };
};

const updateHobbies = async (user, body) => {
  // Validate if the provided data is correct
  // if (!isValid(body)) {
  //   throw new Error(msg.INVALID_DATA);
  // }

  // Find the existing user interest data
  const userInterestData = await Hobbies.findOne({ userId : user._id });

  if (!userInterestData) {
    throw new Error("User interest data not found");
  }

  // Update the user interest data with the provided body
  userInterestData.hobbies = body.Hobbies || userInterestData.hobbies;
  userInterestData.Movies = body.Movies || userInterestData.Movies;
  userInterestData.Music = body.Music || userInterestData.Music;
  userInterestData.Cuisine = body.Cuisine || userInterestData.Cuisine;

  const findUser = await User.findOne({ _id: user._id });
  findUser.hobbies = body.hobbies;

  // Save the updated user interest data
  await userInterestData.save();
  await findUser.save();

  return {
    success: true,
    message: "You have successfully updated your data",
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
