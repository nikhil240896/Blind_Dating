let express = require("express");
let router = express.Router();
const { wrapAsync } = require("../../../../helpers/router.helper");
const {
  userAuthenticate,
  creatorAuthenticate,
  authuthenticate,
} = require("../../../../middleware/jwt.middleware");

const {
  sendOTP,
  verifyOTP,
  login,
  userNameCheck,
  resetPassword,
  verifyResetOtp,
  userProfile,
  updateUserProfile,
} = require("../controllers/user.controller");


router.post("/sendOTP", wrapAsync(sendOTP));
router.post("/verifyOTP", wrapAsync(verifyOTP));
router.post("/login", wrapAsync(login));
router.post("/userNameCheck", wrapAsync(userNameCheck));
router.post("/resetPassword", wrapAsync(resetPassword));
router.post("/verifyResetOtp", wrapAsync(verifyResetOtp));
router.get("/userProfile", authuthenticate, wrapAsync(userProfile));
router.put("/updateUserProfile", authuthenticate, wrapAsync(updateUserProfile));

module.exports = router;
