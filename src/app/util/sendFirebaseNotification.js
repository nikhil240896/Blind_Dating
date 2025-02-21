const admin = require("../modules/firebase/firebase");

// const sendFirebaseNotification = async (tokens, title, body) => {
//   tokens
//     .filter((token) => token.deviceToken)
//     .map(async (token) => {
//       try {
//         const message = {
//           notification: {
//             title: title,
//             body: body,
//           },
//           token: token.deviceToken,
//         };

//         const response = await admin.messaging().send(message);
//       } catch (error) {
//         console.error("Error sending notification:", error);
//       }
//     });
// };

const sendFirebaseNotification = async (fcmTokens, title, body) => {
  if (!fcmTokens.length) {
    console.log("No valid FCM tokens found.");
    return;
  }

  try {
    const message = {
      tokens: fcmTokens,
      notification: { title, body },
    };

    const response = await admin.messaging().sendMulticast(message); // sendAll(messages)
    console.log("Notifications sent successfully:", response);
  } catch (error) {
    console.error("Error sending notifications:", error.message);
    return { message : "Error occurred while sending notifications."}
  }
};

module.exports = { sendFirebaseNotification };
