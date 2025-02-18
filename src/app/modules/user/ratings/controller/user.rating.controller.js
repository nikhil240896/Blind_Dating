const{
    createRating,
    getUserRatingData
}=require("../buisness/user.rating.business");

exports.createRating  = async (req) => await createRating (req.body, req.user, req.params);
exports.getUserRatingData = async (req) => await getUserRatingData(req.user, req.params);
