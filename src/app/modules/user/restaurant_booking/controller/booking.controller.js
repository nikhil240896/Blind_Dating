const{ createBooking, getLatestBooking, getAllBookingsWithGroupMemebers } = require("../buisness/booking.buisness")

exports.createBooking = async (req) => await createBooking(req.user);
exports.getLatestBooking = async (req) => await getLatestBooking(req.user); 
exports.getAllBookingsWithGroupMemebers = async (req) => await getAllBookingsWithGroupMemebers(req.user); 
