let express = require('express');
let router = express.Router();
const {wrapAsync}= require("../../.././../../helpers/router.helper");
const {
    userAuthenticate,
  } = require("../../../../middleware/jwt.middleware");
  
const { createBooking } = require("../controller/booking.controller");

router.post("/createBooking", userAuthenticate , wrapAsync(createBooking) );
module.exports=router;