const {
    submitUserData,
    getUserData,
}= require("../business/personal.information.business")

exports.submitUserData= async(req) => await submitUserData(req.body);
exports.getUserData= async(req) => await getUserData(req.user, req.body); 
