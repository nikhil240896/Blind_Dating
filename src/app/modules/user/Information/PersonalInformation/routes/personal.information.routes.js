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
} = require("../controller/personal.information.controller");

router.post("/submitUserData", userAuthenticate, wrapAsync(submitUserData));

module.exports = router;
