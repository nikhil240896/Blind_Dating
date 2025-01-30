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
  deleteUserData,
} = require("../controller/personal.information.controller");

router.post("/submitUserData", userAuthenticate, wrapAsync(submitUserData));
router.get("/getUserData", userAuthenticate, wrapAsync(getUserData));
router.put("/updateUserData", userAuthenticate, wrapAsync(updateUserData));
router.delete("/deleteUserData", userAuthenticate, wrapAsync(deleteUserData));


module.exports = router;
