const{ 
    createBookingsForAllUsers,
    createBooking, 
    getYourPendingBookings,
    getYourAcceptedBookings,
    getYourRejectedBookings,
    getAllBookingsWithGroupMemebers } = require("../buisness/booking.buisness")
    

exports.createBookingsForAllUsers = async (req) => await createBookingsForAllUsers(req.query);
exports.createBooking = async (req) => await createBooking(req.user, req.query);
exports.getYourPendingBookings = async (req) => await getYourPendingBookings(req.user);
exports.getYourAcceptedBookings = async (req) => await getYourAcceptedBookings(req.user);
exports.getYourRejectedBookings = async (req) => await getYourRejectedBookings(req.user);
exports.getAllBookingsWithGroupMemebers = async (req) => await getAllBookingsWithGroupMemebers(req.user); 
