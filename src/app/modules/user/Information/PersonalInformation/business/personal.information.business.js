const {msg} = require("../../../../../../config/message");
const { User } = require("../../../Registration/models/user.model");
const CryptoJS = require("crypto-js");
const { wrapAsync } = require("../../../../../helpers/router.helper");

let validator = require("validator");

const validateRequiredFields = (body) => {
    const requiredFields = ['firstName', 'lastName', 'email', 'language', 'yourAge', 'State', 'City', 'Country', 'occupation', 'gender'];
    requiredFields.forEach(field => {
        if (!isValid(body[field])) throw `${field} is required`;
    });
};

const fillInformations = async (body)=>{
    validateRequiredFields(body);
    let {firstName, lastName, email,language, yourAge, State, City, Country, occupation, gender} = body;
    if(isNaN(yourAge)|| yourAge < 18) { throw "age is less than 18"; }
    return {
        firstName,
        lastName,
        email: hashedEmail,
        language,
        yourAge,
        State,
        City,
        Country,
        occupation,
        gender
    };
};

const submitUserData = (async (req, res) => {
    const userInfo = await fillInformations(req.body); // Validate and process information

    // Check if user already exists by phone number
    const existingUser = await User.findOne({ phoneNumber: userInfo.phoneNumber });

    if (existingUser) {
        // If user exists, update the user data
        existingUser.firstName = userInfo.firstName;
        existingUser.lastName = userInfo.lastName;
        existingUser.language = userInfo.language;
        existingUser.yourAge = userInfo.yourAge;
        existingUser.State = userInfo.State;
        existingUser.City = userInfo.City;
        existingUser.Country = userInfo.Country;
        existingUser.occupation = userInfo.occupation;
        existingUser.gender = userInfo.gender;

        await existingUser.save();
        return res.status(200).json({
            message: msg.userUpdatedSuccessfully,
            user: existingUser,
        });
    } else {
        // If user doesn't exist, create a new user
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
        });

        await newUser.save();
        return res.status(201).json({
            message: msg.userCreatedSuccessfully,
            user: newUser,
        });
    }
});

module.exports = {
    submitUserData,
};
