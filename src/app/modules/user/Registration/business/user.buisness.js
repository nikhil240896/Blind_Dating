const { Country, State, City } = require('country-state-city');
const { msg } = require("../../../../../config/message");
const { generateAuthToken } = require("../../../../util/generate.token");
const { isValid } = require("../../../../middleware/validator.middleware");
const { sendSmsFromTwilio } = require("../../../../util/springedge");

const { User } = require("../models/user.model");
const { admin_Restaurant } = require("../../../admin/restaurant/login_restaurant/model/restaurant.model");
const CryptoJS = require("crypto-js");
const moment = require("moment-timezone");

const csv = require("csv-parser");
const fs = require("fs");

let validator = require("validator");
const { validate } = require('../../blog/models/user.blog.model');



// const uploadDataFromCsv = async (files) => {

//   if (!files || !files.csvFile) {
//     throw new Error("No file uploaded");
//   }

//   const filePath = `${files.csvFile[0].destination}/${files.csvFile[0].filename}`;

//   const users = [];


//   fs.createReadStream(filePath)
//   .pipe(csv())
//   .on("data", (row) => {
//     try {
//       const formattedPhone = row["phone number"].replace(/[^0-9]/g, "").replace(/^91/, "");
//       const email = row.email.split(",")[0].trim();
//       const spokenLanguages = row.languages ? row.languages.split(",").map(lang => lang.trim()) : [];
//       const hobbies = row.hobbies ? row.hobbies.split(",").map(hobby => hobby.trim()) : [];
//       const randomFourDigit = Math.floor(1000 + Math.random() * 9000);

//       if (!row["full name"] || !email || !formattedPhone) {
//         throw new Error(`Missing required fields in row: ${JSON.stringify(row)}`);
//       }

//       // const existingUser = await User.findOne({ phone: formattedPhone });
//       // if (existingUser) {
//       //   console.log(`User with phone number ${formattedPhone} already exists. Skipping insertion.`);
//       //   return;
//       // }

//       const user = {
//         fullName: row["full name"],
//         email: email,
//         phone: formattedPhone,
//         userName: row["full name"].split(" ").join("") + randomFourDigit,
//         countryCode: 91,
//         otp: "1234",
//         otpDate: new Date(),
//         isVerified: row.isVerified === "true",
//         password: "123456",
//         age: parseInt(row.age, 10),
//         spokenLanguage: spokenLanguages,
//         yourAge: row.age,
//         State: row.State || "Bengaluru",
//         Country: row.Country || "India",
//         hobbies: hobbies,
//         mealPreference: row["meal preference"],
//         venuePreference: row["venue preference"],
//         gender: row.gender,
//         occupation: row.occupation,
//         roleId: 0,
//         role: row.role || "user",

//         // location: {
//         //   type: "Point",
//         //   coordinates: row.location ? row.location.split(",").map(Number) : [],
//         // },
//       };

//       users.push(user);

//     } catch (error) {
//       console.error("Error processing row:", row, error);
//     }
//   })
//   .on("end", async () => {
//     try {

//       if(users.length > 0) {
//         await User.insertMany(users);
//       }

//       return {
//         message : msg.success
//       }

//     } catch (error) {
//       console.error("Error inserting data:", error);
//     }
//   });


// }



const uploadDataFromCsv = async (files) => {

  if (!files || !files.csvFile) {
    throw new Error("No file uploaded");
  }

  const filePath = `${files.csvFile[0].destination}/${files.csvFile[0].filename}`;

  const users = [];


  fs.createReadStream(filePath)
    .pipe(csv())
    .on("data", (row) => {
      try {
        const formattedPhone = row["phone number"].replace(/[^0-9]/g, "").replace(/^91/, "");
        const email = row.email.split(",")[0].trim();
        const spokenLanguages = row.languages ? row.languages.split(",").map(lang => lang.trim()) : [];
        const hobbies = row.hobbies ? row.hobbies.split(",").map(hobby => hobby.trim()) : [];
        const randomFourDigit = Math.floor(1000 + Math.random() * 9000);

        if (!row["full name"] || !email || !formattedPhone) {
          throw new Error(`Missing required fields in row: ${JSON.stringify(row)}`);
        }

        // const existingUser = await User.findOne({ phone: formattedPhone });
        // if (existingUser) {
        //   console.log(`User with phone number ${formattedPhone} already exists. Skipping insertion.`);
        //   return;
        // }

        users.push({
          updateOne: {
            filter: { phone: formattedPhone },
            update: {
              $set: {
                fullName: row["full name"],
                email: email,
                phone: formattedPhone,
                userName: row["full name"].split(" ").join("") + randomFourDigit,
                countryCode: 91,
                otp: "1234",
                otpDate: new Date(),
                isVerified: row.isVerified === "true",
                password: "123456",
                age: parseInt(row.age, 10),
                currentCity: row.currentCity,
                homeTown: row.homeTown,
                spokenLanguage: spokenLanguages,
                yourAge: row.age,
                State: row.State || "Bengaluru",
                Country: row.Country || "India",
                hobbies: hobbies,
                mealPreference: row["Meal preference"],
                venuePreference: row["Venue Preference"],
                budget: row.budget,
                gender: row.gender,
                occupation: row.occupation,
                roleId: 0,
                role: row.role || "user",
                isDeleted: row.isDeleted === "true",
                location: {
                  type: "Point",
                  coordinates: [77.6408, 12.9784],
                },
              },
            },
            upsert: true, // If the user is not found, insert a new one
          },
        });

      } catch (error) {
        console.error("Error processing row:", row, error);
      }
    })
    .on("end", async () => {
      try {

        if (users.length > 0) {
          await User.bulkWrite(users);
        }

        return {
          message: msg.success
        }

      } catch (error) {
        console.error("Error inserting data:", error);
      }
    });

}



const uploadRestaurantFromCsv = async (files) => {

  if (!files || !files.csvFile) {
    throw new Error("No file uploaded");
  }

  console.log("////////////////////////////////////")

  const filePath = `${files.csvFile[0].destination}/${files.csvFile[0].filename}`;

  const users = [];


  fs.createReadStream(filePath)
    .pipe(csv())
    .on("data", (row) => {
      try {

        const randomFourDigit = Math.floor(1000 + Math.random() * 9000);

        const user = {
          userId: row["User Id"] || "60f3b1b3b3b3b3b3b3b3b3b3",
          area: row["Area"],
          restaurantName: row["Name"] || "Koramangala",
          username: row["Name"] + randomFourDigit || "Koramangala2354",
          managerNumber: "9999999999",
          contactName: "Krinshna",
          backupNumber: "9999999999",
          password: "123456",
          roleId: 2,
          budgetRange: row["Budget Range"] || "₹",

          location: {
            type: "Point",
            coordinates: [77.6408, 12.9784],
          },
        };

        users.push(user);

      } catch (error) {
        console.error("Error processing row:", row, error);
      }
    })
    .on("end", async () => {
      try {

        if (users.length > 0) {
          await admin_Restaurant.insertMany(users);
        }

        return {
          message: msg.success
        }

      } catch (error) {
        console.error("Error inserting data:", error);
      }
    });


}



const getCountries = async () => {

  const countries = Country.getAllCountries({});
  return { success: true, msg: 'Countries Data', data: countries };

}

const getState = async (query) => {

  const { countryCode } = query;
  const states = State.getStatesOfCountry(countryCode);
  return { success: true, msg: 'Sate Data', data: states };

}

const getCity = async (query) => {

  const { countryCode = "IN", stateCode = "KA" } = query;

  // const validCountryCode = countryCode || "IN";
  // const validStateCode = stateCode || "KA";

  const cities = City.getCitiesOfState(countryCode, stateCode);
  return { success: true, msg: 'City Data', data: cities };

}



const sendOTP = async (body) => {
  
  let { phone, countryCode = 91 } = body;

  if (phone.length != 10) return { message: msg.invalidPhone };

  let OTP = Math.floor(1000 + Math.random() * 999).toString();

  // console.log("=======", OTP);

  let ciphertext = CryptoJS.AES.encrypt(
    OTP,
    process.env.crypto_secret_key
  ).toString();

  let phoneNumber = `+${countryCode}${phone}`;

  await sendSmsFromTwilio(
    phoneNumber,
    `Please enter this OTP ${OTP} . This code is valid for 10 minutes`,
    OTP
  );

  body.otp = ciphertext;
  body.otpDate = new Date();


  const createuser = await User.findOneAndUpdate(
    { phone: phone },
    { $set: body },
    { new: true, upsert: true }
  );

  return {
    message: msg.success,
    otp : OTP
  };
};

const verifyOTP = async (body) => {
  const { phone, otp, fcmToken } = body;

  if (!isValid(phone)) return { message: "phone is required" };
  if (!isValid(otp)) return { message: "Please provide otp" };

  let foundUser = await User.findOne({ phone: phone, isDeleted: false });
  if (!foundUser) return { message: msg.userNotFound };

  let date1 = foundUser.otpDate;
  let date1Time = date1.getTime();
  let date2 = new Date();
  let date2Time = date2.getTime();
  let minutes = (date2Time - date1Time) / (1000 * 60);

  if (minutes > 10) return { message: msg.expireOtp };

  const bytes = CryptoJS.AES.decrypt(
    foundUser.otp,
    process.env.crypto_secret_key
  );
  const originalText = bytes.toString(CryptoJS.enc.Utf8);

  let isNewUser = false;
  if (foundUser.isVerified == false) isNewUser = true;
  
  if (originalText == otp) {
    foundUser.isVerified = true;
    foundUser.fcmToken = fcmToken;
    res = await foundUser.save();

    return {
      msg: "OTP verified successfully",
      role: foundUser.role,
      roleId: foundUser.roleId,
      token: await generateAuthToken(foundUser),
      _id: foundUser._id,
      isNewUser: isNewUser,
    };
  } else {
    return { message: msg.incorrectOTP };
  }
};

const login = async (body) => {
  const { userName, password, fcmToken, roleId } = body;

  if (!isValid(userName)) return { message: msg.invalidUserName };
  if (!isValid(password)) return { message: "password is required" };

  let foundUser = await User.findOne({ userName: userName ,
    //$or: [{ userName: userName }, { phone: userName }],
    isDeleted: false,
    isVerified: true,
  });
  if (!foundUser) return { message: msg.userNotFound };

  const bytes = CryptoJS.AES.decrypt(
    foundUser.password,
    process.env.crypto_secret_key
  )

  if (roleId === 1) foundUser.role = "admin"

  //const originalText = bytes.toString(CryptoJS.enc.Utf8);

  const originalText = foundUser.password;

  if (originalText == password) {
    foundUser.userFcmToken = fcmToken;
    await foundUser.save();

    return {
      message: "ok",
      role: foundUser.role,
      roleId: foundUser.roleId,
      token: await generateAuthToken(foundUser),
      _id: foundUser._id,
    };

  } else {
    return { message: msg.invalidPassword }
  }
};

const resendOTP = async (body) => {
  const { phone, countryCode = 91 } = body;

  if (!isValid(phone)) return { message: "Phone number is required" };

  const foundUser = await User.findOne({ phone: phone, isDeleted: false });
  if (!foundUser) return { message: msg.userNotFound };

  // Check if the OTP is expired, you can adjust the time limit based on your requirements.
  let date1 = foundUser.otpDate;
  let date1Time = date1.getTime();
  let date2 = new Date();
  let date2Time = date2.getTime();
  let minutes = (date2Time - date1Time) / (1000 * 60);

  if (minutes <= 10) {
    return { message: "OTP is still valid. Please wait until it expires or try after 10 minutes." };
  }

  // Generate a new OTP
  let OTP = Math.floor(1000 + Math.random() * 999999).toString();
  let ciphertext = CryptoJS.AES.encrypt(OTP, process.env.crypto_secret_key).toString();

  // Update OTP and the timestamp
  foundUser.otp = ciphertext;
  foundUser.otpDate = new Date();

  // Send the OTP via SMS (You can reuse the sendSmsFromTwilio function)
  let phoneNumber = `+${countryCode}${phone}`;
  await sendSmsFromTwilio(
    phoneNumber,
    `Please enter this OTP ${OTP} . This code is valid for 10 minutes`,
    OTP
  );

  // Save updated user
  await foundUser.save();

  return {
    message: "OTP resent successfully. Please check your phone for the new OTP.",
  };
};


const userNameCheck = async (body) => {
  const { userName } = body;

  if (!isValid(userName)) return { message: "userName is required" };

  let foundUser = await User.findOne({
    userName: userName,
    isVerified: true,
  });

  if (foundUser) return { message: "Username already exists." };

  return {
    msg: msg.success,
  };
};

// const resetPassword = async (body) => {
//   const { userId, password } = body;

//   if (!isValid(userId)) throw "userId is required";
//   if (!isValid(password)) throw "password is required";

//   let check = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

//   if (!check.test(password)) {
//     throw "Password must be at least 6 characters long, include one letter, one number, and one special character.";
//   }

//   const foundUser = await User.findOne({
//     $or: [{ phone: userId }, { userName: userId }],
//     isDeleted: false,
//   });

//   if (!foundUser) throw msg.userNotFound;

//   let OTP = Math.floor(1000 + Math.random() * 999).toString();
//   let ciphertext = CryptoJS.AES.encrypt(
//     OTP,
//     process.env.crypto_secret_key
//   ).toString();

//   foundUser.resetPassword = CryptoJS.AES.encrypt(
//     password,
//     process.env.crypto_secret_key
//   ).toString();

//   let phoneNumber = `+${foundUser.countryCode}${foundUser.phone}`;
//   console.log(phoneNumber);
//   let abc = sendSmsFromTwilio(
//     phoneNumber,
//     `Please enter this OTP ${OTP} . This code is valid for 10 minutes`,
//     OTP
//   );
//   console.log(abc, "===============");
//   let newDate = new Date();
//   foundUser.otp = ciphertext;
//   foundUser.otpDate = newDate;
//   await foundUser.save();

//   return {
//     msg: msg.success,
//   };
// };

const resetPassword = async (body) => {
  const { userName, newPassword, confirmPassword } = body;

  if (!isValid(userId)) throw "userId is required";
  if (!isValid(password)) throw "password is required";

  let check = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

  if (!check.test(password)) {
    throw "Password must be at least 6 characters long, include one letter, one number, and one special character.";
  }

  // Find user by username (or phone)
  const foundUser = await User.findOne({
    $or: [{ phone: userName }, { userName: userName }],
    isDeleted: false,
  });

  if (!foundUser) throw msg.userNotFound;

  // Encrypt the new password
  foundUser.password = CryptoJS.AES.encrypt(
    newPassword,
    process.env.crypto_secret_key
  ).toString();

  let phoneNumber = `+${foundUser.countryCode}${foundUser.phone}`;
  console.log(phoneNumber);
  let abc = sendSmsFromTwilio(
    phoneNumber,
    `Please enter this OTP ${OTP} . This code is valid for 10 minutes`,
    OTP
  );
  console.log(abc, "===============");
  let newDate = new Date();
  foundUser.otp = ciphertext;
  foundUser.otpDate = newDate;
  await foundUser.save();

  return {
    message: "Password reset successfully",
    success: true,
  };
};


const verifyResetOtp = async (body) => {
  const { userId, otp, fcmToken } = body;

  if (!isValid(userId)) return { message: "userId is required" };
  if (!isValid(otp)) return { message: "Please provide otp" };

  const foundUser = await User.findOne({
    $or: [{ phone: userId }, { userName: userId }],
    isDeleted: false,
  });
  if (!foundUser) return { message: msg.userNotFound };

  let date1 = foundUser.otpDate;
  let date1Time = date1.getTime();
  let date2 = new Date();
  let date2Time = date2.getTime();
  let minutes = (date2Time - date1Time) / (1000 * 60);

  if (minutes > 10) return { message: msg.expireOtp };

  const bytes = CryptoJS.AES.decrypt(
    foundUser.otp,
    process.env.crypto_secret_key
  );
  const originalText = bytes.toString(CryptoJS.enc.Utf8);
  if (originalText == otp) {
    foundUser.password = foundUser.resetPassword;
    foundUser.isVerified = true;
    foundUser.fcmToken = fcmToken;
    res = await foundUser.save();

    return {
      msg: "OTP verified successfully",
      role: foundUser.role,
      roleId: foundUser.roleId,
      token: await generateAuthToken(foundUser),
      _id: foundUser._id,
    };
  } else {
    return { message: msg.incorrectOTP };
  }
};

const userProfile = async (user) => {

  let userProfile = await User.findById(user._id);

  return {
    msg: msg.success,
    data: userProfile,
  };

};

const updateUserProfile = async (user, body) => {

  Object.keys(body).forEach((key) => {
    if (!isValid(body[key])) {
      delete body[key];
    }
  });

  await User.findByIdAndUpdate(user._id, body, { new: true });

  return {
    msg: msg.success,
  };
};

const calculateTimeStamp = async () => {

  let now = moment().tz("Asia/Kolkata"); // Changed to Indian timezone
  let nextWednesday = now.clone().day(3).hour(20).minute(0).second(0);

  // If today is Wednesday and past 8:00 PM, move to next week's Wednesday
  if (now.day() > 3 || (now.day() === 3 && now.hour() >= 20)) {
    nextWednesday.add(7, "days");
  }

  return {
    msg: msg.success,
    timestamp: nextWednesday.unix()
  };
};

module.exports = {
  getCountries,
  getState,
  getCity,
  uploadDataFromCsv,
  uploadRestaurantFromCsv,
  sendOTP,
  verifyOTP,
  login,
  resendOTP,
  userNameCheck,
  resetPassword,
  verifyResetOtp,
  userProfile,
  updateUserProfile,
  calculateTimeStamp
};
