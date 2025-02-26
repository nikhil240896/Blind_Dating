const axios = require("axios");

const API_KEY = "f5b5c583d4a3f000ae3a623e8eed1ef892d8210c34dd8b41";
const API_TOKEN = "83a415017b3f1f6ff4b913486939c42e8dfdd33819d627c4";
//const API_URL = "https://api.exotel.com/v2/accounts/Exotel/messages" + "whatsapp/send";

const ACCOUNT_SID = 'your_account_sid'; // Replace with your Exotel account SID
const EXOTEL_URL = `https://api.exotel.com/v1/Accounts/${ACCOUNT_SID}/WhatsApp/send.json`; // Confirm this endpoint

const from = "9886002026";


// Function to send WhatsApp message
async function sendWhatsAppMessage(to, message) {
    try {
        const response = await axios.post(
            EXOTEL_URL,
            {
                From: 'your_exotel_virtual_number', // Replace with your Exotel virtual number
                To: to,
                Body: message,
                Channel: 'whatsapp', // Confirm this parameter in Exotel's API docs
            },
            {
                auth: {
                    username: apiKey,
                    password: apiToken,
                },
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            }
        );

        console.log('Message sent successfully:', response.data);
    } catch (error) {
        console.error('Error sending message:', error.response ? error.response.data : error.message);
    }
}

// Example usage
const toNumber = '917834913016'; // Replace with the recipient's phone number in international format
const message = 'Hello, this is a test message from Exotel WhatsApp API!';

//sendWhatsAppMessage(toNumber, message);


// chatgpt

// const sendWhatsAppMessage = async (to, message) => {

//     try {
//         const response = await axios.post(
//             API_URL,
//             {
//                 to: to,
//                 message: message
//             },
//             {
//                 headers: {
//                     "Content-Type": "application/json",
//                     "Authorization": `Bearer ${API_TOKEN}`
//                 }
//             }
//         );

//         console.log("Message sent:", response.data);
//     } catch (error) {
//         console.error("Error sending message:", error.response ? error.response.data : error.message);
//     }
// };

// Example usage:




//sendWhatsAppMessage("917834913016", "Hello from WhatsApp API!");