const { msg } = require("../../../../../../config/message");
const { networkingInterest } = require("../model/networking.model");
const {isValid}= require("../../../../../middleware/validator.middleware");

const submitNetworking = async (body, user) => {
  console.log("Received body:", body);

  const newUserNetworking = new networkingInterest({
    ...body,
    userId: user._id,
  });

  const existingNetworking = await networkingInterest.findOne({
    userId: user._id,
  });
  if (existingNetworking) {
    return {
      message: msg.ALREADY_SUBMITTED,
      data: newUserNetworking,
    };
  }

  await newUserNetworking.save();
  return {
    success: true,
    // message:msg.SUCCESS,
    data: newUserNetworking,
  };
};

const getNetworking = async (userId) => {
  if (!userId) {
    throw new Error("User not authenticated");
  }
  const newUserNetworking = await networkingInterest
    .findOne({ userId })
    .select(
      "funNightOut networking industry designation  yearsOfExperience interestedInSameIndustry linkedinProfile _id"
    );

  if (!newUserNetworking) {
    const error = new Error("User Networking data not found");
    throw error;
  }

  const {
    funNightOut,
    networking,
    industry,
    designation,
    yearsOfExperience,
    interestedInSameIndustry,
    linkedinProfile,
    _id,
  } = newUserNetworking;

  return {
    success: true,
    data: newUserNetworking,
  };
};

const updateNetworking = async (userId, body) => {
    if(!isValid(body)){
        throw new Error(msg.INVALID_DATA);
    }
    const networkingData = await networkingInterest.findOne({userId});
    if(!networkingData){
        throw new Error("User Networking data not found");
    }

    networkingData.funNightOut = body.funNightOut || networkingData.funNightOut;
    networkingData.networking = body.networking || networkingData.networking;
    networkingData.industry = body.industry || networkingData.industry;
    networkingData.designation = body.designation || networkingData.designation;
    networkingData.yearsOfExperience = body.yearsOfExperience || networkingData.yearsOfExperience;
    networkingData.interestedInSameIndustry = body.interestedInSameIndustry || networkingData.interestedInSameIndustry;
    networkingData.linkedinProfile = body.linkedinProfile || networkingData.linkedinProfile;

    await networkingData.save();
    return {
        success: true,
        message: msg.SUCCESS,
        data: networkingData,
    };
};

const deleteNetworking = async (user , query) => {
  if(!query.field){
    const deletionResult = await networkingInterest.deleteOne({ userId: user._id });

    if(deletionResult.deletedCount === 0 ){
      throw new Error("User Networking data not found");
    }

    return {
      msg: "User Networking data deleted successfully",
    };
  }
  if(!isValid(query.field)) throw new Error("Field is not valid");
  const fieldToDelete = query.field;

  const updatedNetworking = await networkingInterest.findOneAndUpdate(
    { userId: user._id },
    {
      $set: {
        [fieldToDelete]: null,
      },
    },
    { new: true, upsert: true }
  );
  if(!updateNetworking) throw new Error ("User Networking data not found");

  return{
    msg: `${fieldToDelete} has been deleted successfully`,
    data: updatedNetworking,
  };
};

module.exports = {
  submitNetworking,
  getNetworking,
  updateNetworking,
  deleteNetworking,
};
