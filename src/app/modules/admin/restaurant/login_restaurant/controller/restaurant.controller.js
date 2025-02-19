const{
    createLoginId,
    loginRestaurant,
    getRestaurantName,
    updateRestaurantName,
    getPendingBookings,
    acceptBooking, 
    getAcceptedBookings
}= require("../buisness/restaurant.buisness");

exports.createLoginId = async (req) => await createLoginId(req.body, req.user);
exports.loginRestaurant = async (req) => await loginRestaurant(req.body);
exports.getRestaurantName = async (req) => await getRestaurantName(req.user);
exports.updateRestaurantName = async (req) => await updateRestaurantName(req.body , req.user);
exports.getPendingBookings = async (req) => await getPendingBookings(req.user);
exports.acceptBooking  = async (req) => await acceptBooking (req.params, req.body);
exports.getAcceptedBookings =  async (req) => await getAcceptedBookings(req.user);



