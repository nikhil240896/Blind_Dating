const axios = require("axios");

const API_KEY = "f5b5c583d4a3f000ae3a623e8eed1ef892d8210c34dd8b41";
const API_TOKEN = "83a415017b3f1f6ff4b913486939c42e8dfdd33819d627c4";
const EXOTEL_SID = "plannit1"
const EXOTEL_SUBDOMAIN = "api.exotel.com"
const FROM_NUMBER = "whatsapp:+919886002026"; // whatsapp:+919886002026


// const sendWhatsAppMessage = async (recipients, message) => {
//     const apiUrl = `https://${EXOTEL_SUBDOMAIN}/v2/accounts/${EXOTEL_SID}/messages`;

//     const auth = {
//         username: API_KEY,
//         password: API_TOKEN,
//     };

//     const messages = recipients.map((number) => ({
//         from: `whatsapp:${from}`, // Your Exotel WhatsApp number
//         to: `whatsapp:${number}`,
//         content: {
//             recipient_type: "individual",
//             type: "text",
//             text: {
//                 preview_url: false,
//                 body: message,
//             },
//         },
//     }));

//     const data = {
//         custom_data: "bulk_message",
//         whatsapp: { messages },
//     };

//     try {
//         const response = await axios.post(apiUrl, data, { auth });
//         console.log("Message sent successfully:", response.data);
//     } catch (error) {
//         console.error("Error sending message:", error.response?.data || error.message);
//     }
// };




// const sendWhatsAppMessage = async (recipients, message) => {
//     const apiUrl = `https://${EXOTEL_SUBDOMAIN}/v2/accounts/${EXOTEL_SID}/messages`;
  
//     // Use Base64 authentication header
//     const authHeader = `Basic ${Buffer.from(`${API_KEY}:${API_TOKEN}`).toString("base64")}`;
  
//     // Construct messages
//     const messages = recipients.map((number) => ({
//       from: FROM_NUMBER,
//       to: `whatsapp:${number}`,
//       content: {
//         recipient_type: "individual",
//         type: "text",
//         text: {
//           preview_url: false,
//           body: message,
//         },
//       },
//     }));
  
//     const data = {
//       custom_data: "bulk_message",
//       whatsapp: { messages },
//     };
  
//     console.log("Payload being sent:", JSON.stringify(data, null, 2)); // Debugging
  
//     try {
//       const response = await axios.post(apiUrl, data, {
//         headers: {
//           Authorization: authHeader,
//           "Content-Type": "application/json",
//         },
//       });
//       console.log("✅ Message sent successfully:", response.data);
//     } catch (error) {
//       console.error("❌ Error sending message:", error.response?.data || error.message);
//     }
//   };
  

const sendWhatsAppMessage = async (recipient, message) => {
    const apiUrl = `https://${EXOTEL_SUBDOMAIN}/v2/accounts/${EXOTEL_SID}/messages`;
  
    const authHeader = `Basic ${Buffer.from(`${API_KEY}:${API_TOKEN}`).toString("base64")}`;
  
    const data = {
      custom_data: "single_message", // bulk_message
      whatsapp: {
        messages: [
          {
            from: FROM_NUMBER,
            to: `whatsapp:${recipient}`,
            content: {
              recipient_type: "individual",
              type: "text",
              text: {
                preview_url: false,
                body: message,
              },
            },
          },
        ],
      },
    };
  
    console.log(`📨 Sending message to ${recipient}:`, JSON.stringify(data, null, 2));
  
    try {
      const response = await axios.post(apiUrl, data, {
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/json",
        },
      });
      console.log(`✅ Message sent to ${recipient}:`, response.data);
    } catch (error) {
      console.error(`❌ Error sending message to ${recipient}:`);
      console.error(JSON.stringify(error.response?.data, null, 2) || error.message);
    }
  };
  
  // Send messages one by one
  const recipients = ["+917834913016", "+916392635494"];
  recipients.forEach((number) => sendWhatsAppMessage(number, "Hello! This is a test message from Exotel."));
  

// const recipients = ["+917834913016", "+916392635494"]; // Replace with real numbers
// sendWhatsAppMessage(recipients, "Hello! This is a test message from Exotel.");