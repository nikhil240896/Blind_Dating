const admin = require("firebase-admin");
const serviceAccount = require("./chatapp-b42b5-firebase-adminsdk-fbsvc-1ea407ae4b.json");

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
});

module.exports = admin;