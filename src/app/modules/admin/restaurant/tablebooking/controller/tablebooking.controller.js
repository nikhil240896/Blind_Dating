const{
    createTableBooking,
}= require("../business/tablebooking.business");

exports.createTableBooking = async (req) => await createTableBooking(req.body, req.user);