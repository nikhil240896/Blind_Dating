const{ createBooking, getYourBooking, getAllBookingsWithGroupMemebers } = require("../buisness/booking.buisness")

exports.createBooking = async (req) => await createBooking(req.user);
exports.getYourBooking = async (req) => await getYourBooking(req.user);
exports.getAllBookingsWithGroupMemebers = async (req) => await getAllBookingsWithGroupMemebers(req.user); 
