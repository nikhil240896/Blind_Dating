const twilio = require("twilio");

// Create a Twilio client using your account SID and Auth Token
const client = new twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const sendSmsFromTwilio = async (phoneNumber, message, otp) => {
  try {
    const messageSent = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER, // Your Twilio phone number
      to: phoneNumber, // Recipient's phone number
    });

    console.log("OTP sent successfully:", messageSent.sid);
    return { success: true, message: messageSent };
  } catch (error) {
    console.error("Error sending SMS:", error);
    return { success: false, error: error.message || error };
  }
};

module.exports = { sendSmsFromTwilio };
