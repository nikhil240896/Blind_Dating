const { msg } = require("../../../../../../config/message");
const { User } = require("../../../Registration/models/user.model");
const CryptoJS = require("crypto-js");
const { wrapAsync } = require("../../../../../helpers/router.helper");
const jwt = require("jsonwebtoken");
let validator = require("validator");
const { isValid } = require("../../../../../middleware/validator.middleware");
const {
  userAuthenticate,
} = require("../../../../../middleware/jwt.middleware");

// const validateRequiredFields = (body) => {
//   const requiredFields = [
//     "firstName",
//     "lastName",
//     "email",
//     "language",
//     "yourAge",
//     "State",
//     "City",
//     "Country",
//     "occupation",
//     "gender",
//     "spokenLanguage",
//   ];
//   requiredFields.forEach((field) => {
//     if (!isValid(body[field])) throw `${field} is required`;
//   });
// };

// const fillInformations = async (body) => {
//   validateRequiredFields(body);
//   let {
//     firstName,
//     lastName,
//     email,
//     language,
//     yourAge,
//     State,
//     City,
//     Country,
//     occupation,
//     gender,
//     spokenLanguage,
//   } = body;
//   if (isNaN(yourAge) || yourAge < 18) {
//     throw "age is less than 18";
//   }
//   return {
//     firstName,
//     lastName,
//     email,
//     language,
//     yourAge,
//     State,
//     City,
//     Country,
//     occupation,
//     gender,
//     spokenLanguage,
//   };
// };

// const submitUserData = async (body) => {
//   const userInfo = await fillInformations(body); // Validate and process information

//   // Check if user already exists by phone number
//   const existingUser = await User.findOne({
//     phoneNumber: userInfo.phoneNumber,
//   });

//   if (existingUser) {
//     // If user exists, update the user data
//     existingUser.firstName = userInfo.firstName;
//     existingUser.lastName = userInfo.lastName;
//     existingUser.language = userInfo.language;
//     existingUser.yourAge = userInfo.yourAge;
//     existingUser.State = userInfo.State;
//     existingUser.City = userInfo.City;
//     existingUser.Country = userInfo.Country;
//     existingUser.occupation = userInfo.occupation;
//     existingUser.gender = userInfo.gender;
//     existingUser.spokenLanguage = userInfo.spokenLanguage;

//     await existingUser.save();
//     return {
//       msg: msg.success,
//     };
//   } else {
//     // If user doesn't exist, create a new user
//     const newUser = new User({
//       firstName: userInfo.firstName,
//       lastName: userInfo.lastName,
//       phoneNumber: userInfo.phoneNumber,
//       language: userInfo.language,
//       yourAge: userInfo.yourAge,
//       State: userInfo.State,
//       City: userInfo.City,
//       Country: userInfo.Country,
//       occupation: userInfo.occupation,
//       gender: userInfo.gender,
//     });

//     await newUser.save();
//     return {
//       msg: msg.success,
//       // user: newUser,
//     };
//   }
// };

const validateRequiredFields = (body) => {
  const requiredFields = [
    "firstName",
    "lastName",
    "email",
    "language",
    "yourAge",
    "State",
    "City",
    "Country",
    "occupation",
    "gender",
    "spokenLanguage",
    "hobbies",
    "lat",
    "lng",
  ];
  requiredFields.forEach((field) => {
    if (!isValid(body[field])) throw `${field} is required`;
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
    State,
    City,
    Country,
    occupation,
    gender,
    spokenLanguage,
    hobbies,
    lat,
    lng,
  } = body;

  if (isNaN(yourAge) || yourAge < 18) {
    throw "age is less than 18";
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
    State,
    City,
    Country,
    occupation,
    gender,
    spokenLanguage,
    hobbies,
    location,
  };
};

const submitUserData = async (body) => {
  const userInfo = await fillInformations(body);

  const existingUser = await User.findOne({
    phoneNumber: userInfo.phoneNumber,
  });

  if (existingUser) {
    existingUser.firstName = userInfo.firstName;
    existingUser.lastName = userInfo.lastName;
    existingUser.language = userInfo.language;
    existingUser.yourAge = userInfo.yourAge;
    existingUser.State = userInfo.State;
    existingUser.City = userInfo.City;
    existingUser.Country = userInfo.Country;
    existingUser.occupation = userInfo.occupation;
    existingUser.gender = userInfo.gender;
    existingUser.spokenLanguage = userInfo.spokenLanguage;
    existingUser.location = userInfo.location;
    existingUser.hobbies=userInfo.hobbies;

    await existingUser.save();
    return {
      msg: msg.success,
    };
  } else {
    const newUser = new User({
      firstName: userInfo.firstName,
      lastName: userInfo.lastName,
      phoneNumber: userInfo.phoneNumber,
      language: userInfo.language,
      yourAge: userInfo.yourAge,
      State: userInfo.State,
      City: userInfo.City,
      Country: userInfo.Country,
      occupation: userInfo.occupation,
      gender: userInfo.gender,
      spokenLanguage: userInfo.spokenLanguage,
      location: userInfo.location,
      hobbies:userInfo.hobbies,
    });

    await newUser.save();
    return {
      msg: msg.success,
      // user: newUser,
    };
  }
};

const getUserData = async (user) => {
  if (!user) {
    throw new Error("User not authenticated");
  }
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
  if (!user) {
    throw new Error("User not authenticated");
  }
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
  if (!user) {
    return {
      status: "error",
      message: "User not found",
    };
  }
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
