const{
    createLoginId,
    loginRestaurant,
    getRestaurantName,
    updateRestaurantName,
    getPendingBookings,
    getAcceptedBookings,
    acceptBooking 
}= require("../buisness/restaurant.buisness");

exports.createLoginId = async (req) => await createLoginId(req.body, req.user);
exports.loginRestaurant = async (req) => await loginRestaurant(req.body);
exports.getRestaurantName = async (req) => await getRestaurantName(req.user);
exports.updateRestaurantName = async (req) => await updateRestaurantName(req.body , req.user);
exports.getPendingBookings = async (req) => await getPendingBookings(req.user);
exports.getAcceptedBookings =  async (req) => await getAcceptedBookings(req.user);
exports.acceptBooking  = async (req) => await acceptBooking (req.params);



