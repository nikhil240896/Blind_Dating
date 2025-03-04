let express = require("express");
let router = express.Router();
const { wrapAsync } = require("../../../../helpers/router.helper");
const {
  userAuthenticate,
  creatorAuthenticate,
  authuthenticate,
} = require("../../../../middleware/jwt.middleware");

const fileUploader = require("../../../../middleware/fileUploader");

const {
  getCountries,
  getState,
  getCity,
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
} = require("../controllers/user.controller");

router.get("/getCountries", wrapAsync(getCountries));
router.get("/getState", wrapAsync(getState));
router.get("/getCity", wrapAsync(getCity));

router.post("/uploadData", fileUploader([{ name: "csvFile", maxCount: 1 }], "csvFile"), wrapAsync(uploadDataFromCsv));


router.post("/sendOTP", wrapAsync(sendOTP));
router.post("/verifyOTP", wrapAsync(verifyOTP));
router.post("/login", wrapAsync(login));
router.post("/userNameCheck", wrapAsync(userNameCheck));
router.post("/resetPassword", wrapAsync(resetPassword));
router.post("/verifyResetOtp", wrapAsync(verifyResetOtp));
router.get("/userProfile", authuthenticate, wrapAsync(userProfile));
router.put("/updateUserProfile", authuthenticate, wrapAsync(updateUserProfile));
router.get("/calculateTimeStamp", wrapAsync(calculateTimeStamp));

module.exports = router;
