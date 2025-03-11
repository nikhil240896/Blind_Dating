let express = require('express');
let router = express.Router();
const {wrapAsync}= require("../../../../helpers/router.helper");
const { userAuthenticate } = require("../../../../middleware/jwt.middleware");
  
const { createBookingsForAllUsers, createBooking, getYourPendingBookings, getYourAcceptedBookings, getYourRejectedBookings, getAllBookingsWithGroupMemebers } = require("../controller/booking.controller");

router.get("/createBookingsForAllUsers", wrapAsync(createBookingsForAllUsers) );
router.get("/createBooking", userAuthenticate , wrapAsync(createBooking) );
router.get("/getYourPendingBookings", userAuthenticate , wrapAsync(getYourPendingBookings) );
router.get("/getYourAcceptedBookings", userAuthenticate , wrapAsync(getYourAcceptedBookings) );
router.get("/getYourRejectedBookings", userAuthenticate , wrapAsync(getYourRejectedBookings) );
router.get("/getAllBookingsWithGroupMemebers", userAuthenticate , wrapAsync(getAllBookingsWithGroupMemebers) );

module.exports=router;