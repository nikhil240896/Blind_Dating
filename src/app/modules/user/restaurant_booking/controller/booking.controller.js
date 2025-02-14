const{ createBooking } = require("../buisness/booking.buisness")

exports.createBooking = async (req) => await createBooking(req.body, req.user);
