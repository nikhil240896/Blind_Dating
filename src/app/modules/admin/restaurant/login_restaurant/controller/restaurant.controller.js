const{
    createLoginId,
    getRestaurantName,
    updateRestaurantName,
    getBookings,
    acceptBooking 
}= require("../buisness/restaurant.buisness");

exports.createLoginId = async (req) => await createLoginId(req.body, req.user);
exports.getRestaurantName = async (req) => await getRestaurantName(req.user);
exports.updateRestaurantName = async (req) => await updateRestaurantName(req.body , req.user);
exports.getBookings = async (req) => await getBookings(req.user);
exports.acceptBooking  = async (req) => await acceptBooking (req.params);



