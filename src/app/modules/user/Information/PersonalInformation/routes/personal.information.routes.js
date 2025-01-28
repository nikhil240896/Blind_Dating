let express = require("express");
let router = express.Router();
const { wrapAsync } = require("../../../../../helpers/router.helper");
const {
  userAuthenticate,
  creatorAuthenticate,
  authuthenticate,
} = require("../../../../../middleware/jwt.middleware");

const {
  submitUserData,
  getUserData,
  updateUserData,
} = require("../controller/personal.information.controller");

router.post("/submitUserData", userAuthenticate, wrapAsync(submitUserData));
router.get("/getUserData", userAuthenticate, wrapAsync(getUserData));
router.put("/updateUserData", userAuthenticate, wrapAsync(updateUserData));


module.exports = router;
