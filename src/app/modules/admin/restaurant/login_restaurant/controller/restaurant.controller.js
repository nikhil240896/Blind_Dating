const{
    createLoginId,
    getRestaurantName,
    updateRestaurantName,
    acceptBooking 
}= require("../buisness/restaurant.buisness");

exports.createLoginId = async (req) => await createLoginId(req.body, req.user);
exports.getRestaurantName = async (req) => await getRestaurantName(req.user);
exports.updateRestaurantName = async (req) => await updateRestaurantName(req.body , req.user);
exports.acceptBooking  = async (req) => await acceptBooking (req.params);



