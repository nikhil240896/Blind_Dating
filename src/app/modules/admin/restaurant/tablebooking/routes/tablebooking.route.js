let express = require("express");
let router = express.Router();

const {wrapAsync}= require("../../../../../helpers/router.helper")

const {
    createTableBooking
}= require("../../../../../middleware/jwt.middleware");

router.post("/create", wrapAsync(createTableBooking));

module.exports = router;
