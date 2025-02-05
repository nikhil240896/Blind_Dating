const { msg } = require("../../../../../../config/message");
const { networkingInterest } = require("../model/networking.model");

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

const updateNetworking = async (body, user) => {};

const deleteNetworking = async (body, user) => {};

module.exports = {
  submitNetworking,
  getNetworking,
  updateNetworking,
  deleteNetworking,
};
