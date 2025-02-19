let express = require('express');
let router = express.Router();
const {wrapAsync}= require("../../../../helpers/router.helper");
const { userAuthenticate } = require("../../../../middleware/jwt.middleware");
  
const { createBooking, getAllBookingsWithGroupMemebers } = require("../controller/booking.controller");

router.get("/createBooking", userAuthenticate , wrapAsync(createBooking) );
router.get("/getAllBookingsWithGroupMemebers", userAuthenticate , wrapAsync(getAllBookingsWithGroupMemebers) );
module.exports=router;