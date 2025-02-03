const { msg } = require("../../../../../../config/message");
const { userInterest } = require("../model/interest.model");
const { isValid } = require("../../../../../middleware/validator.middleware");

// const submitUserInterest = async (body, user) => {
//   console.log("Received body:", body);
//   if (!isValid(body)) {
//     throw new Error(msg.INVALID_DATA);
//   }
//   const newUserInterest = new userInterest({ body, user: user._id });
//   await newUserInterest.save();
//   return {
//     success: true,
//     message: msg.INTEREST_SUBMITTED_SUCCESSFULLY,
//     data: newUserInterest,
//   };
// };

const submitUserInterest = async (body, user) => {
  console.log("Received body:", body);

  if (!isValid(body)) {
    throw new Error(msg.INVALID_DATA);
  }

  const newUserInterest = new userInterest({
    ...body,
    userId: user._id,
  });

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
    .select("Diet Venue Budget _id");
  if (!userInterestData) {
    throw new Error("User interest data not found");
  }
  const { Diet, Venue, Budget, _id } = userInterestData;
  return {
    success: true,
    data: { Diet, Venue, Budget, _id },
  };
};

module.exports = {
  submitUserInterest,
  getUserInterest,
};
