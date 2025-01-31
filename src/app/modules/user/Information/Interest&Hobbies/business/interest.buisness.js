const {msg} = require("../../../../../../config/message");
const {userInterest} = require("../model/interest.model")
const { isValid } = require("../../../../../middleware/validator.middleware");

const submitUserInterest = async(body)=>{
    if (!isValid(body)) {
        throw new Error(msg.INVALID_DATA); // Return an error message if validation fails
      }
      const newUserInterest = new userInterest(body);
      await newUserInterest.save();
      return {
        success: true,
        message: msg.INTEREST_SUBMITTED_SUCCESSFULLY, // Assuming `msg.INTEREST_SUBMITTED_SUCCESSFULLY` exists
        data: newUserInterest,
      };
}

module.exports={
    submitUserInterest
}

