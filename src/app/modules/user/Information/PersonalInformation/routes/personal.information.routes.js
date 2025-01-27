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
} = require("../controller/personal.information.controller");

router.post("/submitUserData", userAuthenticate, wrapAsync(submitUserData));
router.get("/getUserData", userAuthenticate, wrapAsync(getUserData));


module.exports = router;
