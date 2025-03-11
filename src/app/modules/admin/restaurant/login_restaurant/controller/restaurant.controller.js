const{
    createLoginId,
    loginRestaurant,
    getRestaurantName,
    updateRestaurantName,
    deleteRestaurant,
    getPendingBookings,
    getAcceptedBookings,
    getRejectedBookings,
    updateBooking, 
    updateConcludedMeetings,
    getMembersOfSingleGroup,
    getUniqueCities,
    getUniqueAreas,
    filterRestaurant,
    getGroupsByRestaurantId,
}= require("../buisness/restaurant.buisness");

exports.createLoginId = async (req) => await createLoginId(req.body, req.user);
exports.loginRestaurant = async (req) => await loginRestaurant(req.body);
exports.getRestaurantName = async (req) => await getRestaurantName(req.user, req.query);
exports.updateRestaurantName = async (req) => await updateRestaurantName(req.user, req.body, req.params);
exports.deleteRestaurant = async (req) => await deleteRestaurant(req.user, req.params);
exports.getPendingBookings = async (req) => await getPendingBookings(req.user);
exports.getAcceptedBookings =  async (req) => await getAcceptedBookings(req.user);
exports.getRejectedBookings =  async (req) => await getRejectedBookings(req.user);
exports.updateBooking  = async (req) => await updateBooking (req.params, req.body, req.user);
exports.updateConcludedMeetings = async (req) => await updateConcludedMeetings(req.params, req.body, req.user);
exports.getMembersOfSingleGroup =  async (req) => await getMembersOfSingleGroup(req.params, req.user);
exports.getUniqueCities =  async (req) => await getUniqueCities(req.user);
exports.getUniqueAreas =  async (req) => await getUniqueAreas(req.user, req.query);
exports.filterRestaurant =  async (req) => await filterRestaurant(req.user, req.body);
exports.getGroupsByRestaurantId =  async (req) => await getGroupsByRestaurantId(req.user, req.params, req.body);



