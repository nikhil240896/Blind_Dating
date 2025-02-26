const { msg } = require("../../../../../config/message");
const { Rating } = require("../models/user.rating.model");
const { User } = require("../../Registration/models/user.model");
const { messages } = require("springedge");

const createRating = async (body, user, params) => {
  const ratedBy = user._id;
  const ratedUser = params.id;

  const { punctuality, politeness } = body;

  if (punctuality === undefined || politeness === undefined) {
    return { message: 'punctuality and politeness are required.' };
  }

  if (punctuality < 1 || punctuality > 5 || politeness < 1 || politeness > 5) {
    return { message: 'punctuality and politeness must be between 1 and 5.' };
  }

  const existingRating = await Rating.findOne({ ratedUser, ratedBy });

  if (existingRating) {
    return { message: 'you have already rated this user.' }
  }

  const newRating = new Rating({
    ratedBy,
    ratedUser,
    punctuality,
    politeness
  });

  await newRating.save();

  return {
    message : msg.success
  }

};

// Not being used here
const getUserRatingData = async (user, params) => {
  const ratedUserId = params.id;

  const ratings = await Rating.find({ ratedUser : ratedUserId });

  if(!ratings || ratings.length == 0) {
    return {
      message: 'No one has rated this user yet.'
    }
  }

  let totalPunctuality = 0;
  let totalPoliteness = 0;

  ratings.map((rating) => {
    totalPunctuality += rating.punctuality;
    totalPoliteness += rating.politeness;
  })

  const punctualityRating = totalPunctuality / ratings.length;
  const politenessRating = totalPoliteness / ratings.length;

  return {
    message : msg.success,
    punctualityRating,
    politenessRating
  }
};

module.exports = {
  createRating ,
  getUserRatingData,
}