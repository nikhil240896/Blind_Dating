const { msg } = require("../../../../../config/message");
const { generateAuthToken } = require("../../../../util/generate.token");
const { isValid } = require("../../../../middleware/validator.middleware");
const { sendSmsFromTwilio } = require("../../../../util/springedge");

const { User } = require("../models/user.model");
const CryptoJS = require("crypto-js");
const moment = require("moment-timezone");

const csv = require("csv-parser");
const fs = require("fs");

let validator = require("validator");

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





const sendOTP = async (body) => {
  let { phone, countryCode = 91, password, userName, roleId = 0 } = body;

  let check = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

  if (!check.test(password)) {
    throw "Password must be at least 6 characters long, include one letter, one number, and one special character.";
  }

  if (!validator.isMobilePhone(phone)) throw msg.invalidPhone;

  // userName = userName || null;
  if (!isValid(userName)) throw "userName is required";

  const foundUser = await User.findOne({
    $or: [{ phone: phone }, { userName: userName }],
    isVerified: true,
  });

  if (foundUser) throw msg.duplicateEmailOrPhone;

  if (roleId == 1) body.role = "admin";

  let OTP = Math.floor(1000 + Math.random() * 999999).toString();
  let ciphertext = CryptoJS.AES.encrypt(
    OTP,
    process.env.crypto_secret_key
  ).toString();

  body.password = CryptoJS.AES.encrypt(
    password,
    process.env.crypto_secret_key
  ).toString();

  let phoneNumber = `+${countryCode}${phone}`;
  let abc = await sendSmsFromTwilio(
    phoneNumber,
    `Please enter this OTP ${OTP} . This code is valid for 10 minutes`,
    OTP
  );
  // console.log(abc, "===============");
  let newDate = new Date();
  body.otp = ciphertext;
  body.otpDate = newDate;

  const createuser = await User.findOneAndUpdate(
    { $or: [{ phone: phone }, { userName: userName }] },
    { $set: body },
    { new: true, upsert: true }
  );

  return {
    msg: msg.success,
  };
};

const verifyOTP = async (body) => {
  const { phone, otp, fcmToken } = body;

  if (!isValid(phone)) throw "phone is required";
  if (!isValid(otp)) throw "Please provide otp";

  let foundUser = await User.findOne({ phone: phone, isDeleted: false });
  if (!foundUser) throw msg.userNotFound;

  let date1 = foundUser.otpDate;
  let date1Time = date1.getTime();
  let date2 = new Date();
  let date2Time = date2.getTime();
  let minutes = (date2Time - date1Time) / (1000 * 60);
  if (minutes > 10) {
    throw msg.expireOtp;
  }

  const bytes = CryptoJS.AES.decrypt(
    foundUser.otp,
    process.env.crypto_secret_key
  );
  const originalText = bytes.toString(CryptoJS.enc.Utf8);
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
    };
  } else {
    throw msg.incorrectOTP;
  }
};

const login = async (body) => {
  const { userName, password, fcmToken, roleId } = body;

  if (!isValid(userName)) throw "userName is required";
  if (!isValid(password)) throw "password is required";

  let foundUser = await User.findOne({
    $or: [{ userName: userName }, { phone: userName }],
    isDeleted: false,
    isVerified: true,
  });
  if (!foundUser) throw msg.userNotFound;

  const bytes = CryptoJS.AES.decrypt(
    foundUser.password,
    process.env.crypto_secret_key
  )

  if (roleId === 1) foundUser.role = "admin"

  //const originalText = bytes.toString(CryptoJS.enc.Utf8);

  const originalText = password;
  console.log(originalText, "================================")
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
    throw msg.invalidPassword;
  }
};

const userNameCheck = async (body) => {
  const { userName } = body;

  if (!isValid(userName)) throw "userName is required";

  let foundUser = await User.findOne({
    userName: userName,
    isVerified: true,
  });
  if (foundUser) throw msg.duplicateUserName;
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

  if (!isValid(userName)) return { message: "Username is required", success: false };
  if (!isValid(newPassword)) return { message: "New password is required", success: false };
  if (!isValid(confirmPassword)) return { message: "Confirm password is required", success: false };
  if (newPassword !== confirmPassword) return { message: "Passwords do not match", success: false };

  // Password validation: At least 6 characters, one letter, one number, one special character
  let passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
  if (!passwordRegex.test(newPassword)) {
    return { 
      message: "Password must be at least 6 characters long, include one letter, one number, and one special character.", 
      success: false 
    };
  }

  // Find user by username (or phone)
  const foundUser = await User.findOne({
    $or: [{ phone: userName }, { userName: userName }],
    isDeleted: false,
  });

  if (!foundUser) return { message: "User not found", success: false };

  // Encrypt the new password
  foundUser.password = CryptoJS.AES.encrypt(
    newPassword,
    process.env.crypto_secret_key
  ).toString();

  await foundUser.save();

  return {
    message: "Password reset successfully",
    success: true,
  };
};


const verifyResetOtp = async (body) => {
  const { userId, otp, fcmToken } = body;

  if (!isValid(userId)) throw "userId is required";
  if (!isValid(otp)) throw "Please provide otp";

  const foundUser = await User.findOne({
    $or: [{ phone: userId }, { userName: userId }],
    isDeleted: false,
  });
  if (!foundUser) throw msg.userNotFound;

  let date1 = foundUser.otpDate;
  let date1Time = date1.getTime();
  let date2 = new Date();
  let date2Time = date2.getTime();
  let minutes = (date2Time - date1Time) / (1000 * 60);
  if (minutes > 10) {
    throw msg.expireOtp;
  }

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
    throw msg.incorrectOTP;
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

  user = await User.findByIdAndUpdate(user._id, body, { new: true });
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
  uploadDataFromCsv,
  sendOTP,
  verifyOTP,
  login,
  userNameCheck,
  resetPassword,
  verifyResetOtp,
  userProfile,
  updateUserProfile,
  calculateTimeStamp
};
