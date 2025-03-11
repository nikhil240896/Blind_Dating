const jwt = require("jsonwebtoken");
let validator = require("validator");
const { Country, State, City } = require('country-state-city');

const { msg } = require("../../../../../../config/message");
const { User } = require("../../../Registration/models/user.model");
const CryptoJS = require("crypto-js");
const { wrapAsync } = require("../../../../../helpers/router.helper");
const { isValid } = require("../../../../../middleware/validator.middleware");
const { userAuthenticate } = require("../../../../../middleware/jwt.middleware");



const validateRequiredFields = (body) => {
  const requiredFields = [
    "firstName",
    "lastName",
    "email",
    "language",
    "yourAge",
    "country",
    "state",
    "city",
    "occupation",
    "gender",
    "spokenLanguage",
    "hobbies",
    "lat",
    "lng",
  ];
  requiredFields.forEach((field) => {
    if (!isValid(body[field])) return { message  : `${field} is required` }; // throw
  });
};

const fillInformations = async (body) => {
  validateRequiredFields(body);
  let {
    firstName,
    lastName,
    email,
    language,
    yourAge,
    state,
    city,
    country,
    occupation,
    gender,
    hobbies,
    spokenLanguage,
    lat,
    lng,

  } = body;

  if (isNaN(yourAge) || yourAge < 18) {
    return "age is less than 18";
  }

  const location = {
    type: "Point",
    coordinates: [lng, lat],
  };

  return {
    firstName,
    lastName,
    email,
    language,
    yourAge,
    state,
    city,
    country,
    occupation,
    gender,
    spokenLanguage,
    hobbies,
    location,
  };
};

const submitUserData = async (user, body) => {
  const userInfo = await fillInformations(body);

  console.log("==========================userInfo=================", userInfo);

  const existingUser = user;

  if (existingUser && existingUser.firstName) {
    return { message : "You have already submitted your data."};
  }

  if (existingUser) {

    existingUser.firstName = userInfo.firstName;
    existingUser.lastName = userInfo.lastName;
    existingUser.language = userInfo.language;
    existingUser.yourAge = userInfo.yourAge;
    existingUser.Country = userInfo.country;
    existingUser.State = userInfo.state;
    existingUser.City = userInfo.city;
    existingUser.occupation = userInfo.occupation;
    existingUser.gender = userInfo.gender;
    existingUser.spokenLanguage = userInfo.spokenLanguage;
    existingUser.location = userInfo.location;
    existingUser.hobbies = userInfo.hobbies;
    existingUser.email = userInfo.email;
    //existingUser.location = userInfo.location;

    if (body.lat && body.lng) {
      existingUser.location = {
        type: "Point",
        coordinates: [parseFloat(body.lng), parseFloat(body.lat)],
      };
    }

    await existingUser.save();
    return {
      msg: msg.success,
    };

  } else {
    const newUser = new User({
      firstName: userInfo.firstName,
      lastName: userInfo.lastName,
      fullName : `${userInfo.firstName} ${userInfo.lastName}`, // not to be sent from postman
      email: userInfo.email,
      // phoneNumber: userInfo.phoneNumber,
      language: userInfo.language,
      yourAge: userInfo.yourAge,
      Country: userInfo.country.split(", ")[1],
      State: userInfo.state.split(", ")[1],
      City: userInfo.city,
      occupation: userInfo.occupation,
      gender: userInfo.gender,
      spokenLanguage: userInfo.spokenLanguage,
      //location: userInfo.location,

      hobbies:userInfo.hobbies,
    });

    if (userInfo.lat && userInfo.lng) {
      //newUser.location = location;
      newUser.location = {
        type: "Point",
        coordinates: [parseFloat(userInfo.lng), parseFloat(userInfo.lat)], // [longitude, latitude]
      };
    }

    await newUser.save();

    return {
      msg: msg.success,
      // user: newUser,
    };
  }
};

const getUserData = async (user) => {

  return {
    msg: msg.success,
    data: {
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      language: user.language,
      yourAge: user.yourAge,
      State: user.State,
      City: user.City,
      Country: user.Country,
      spokenLanguage: user.spokenLanguage,
      updatedAt: user.updatedAt,
      userName: user.userName,
      gender: user.gender,
      occupation: user.occupation,
      location: user.location,
      hobbies:user.hobbies,
    },
  };

};

const updateUserData = async (user, updatedData) => {
  
  user.firstName = updatedData.firstName || user.firstName;
  user.lastName = updatedData.lastName || user.lastName;
  user.language = updatedData.language || user.language;
  user.yourAge = updatedData.yourAge || user.yourAge;
  user.State = updatedData.State || user.State;
  user.City = updatedData.City || user.City;
  user.Country = updatedData.Country || user.Country;
  user.spokenLanguage = updatedData.spokenLanguage || user.spokenLanguage;
  user.gender = updatedData.gender || user.gender;
  user.occupation = updatedData.occupation || user.occupation;
  user.hobbies  = updatedData.hobbies || user.hobbies;
  user.updatedAt = new Date();

  await user.save();

  return {
    msg: msg.success,
  };

};

const deleteUserData = async (user) => {
  
  user.firstName = null;
  user.lastName = null;
  user.email = null;
  user.language = null;
  user.yourAge = null;
  user.State = null;
  user.City = null;
  user.Country = null;
  user.occupation = null;
  user.gender = null;
  user.spokenLanguage = null;

  await user.save();

  return {
    status: "success",
    message: "User form data deleted successfully.",
  };
  
};

module.exports = {
  submitUserData,
  getUserData,
  updateUserData,
  deleteUserData,
};
