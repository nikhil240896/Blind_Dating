const {
    submitUserData,
    getUserData,
    updateUserData,
    deleteUserData,
}= require("../business/personal.information.business")

exports.submitUserData= async(req) => await submitUserData(req.user, req.body);
exports.getUserData= async(req) => await getUserData(req.user, req.body);
exports.updateUserData= async(req) => await updateUserData(req.user, req.body); 
exports.deleteUserData= async(req) => await deleteUserData(req.user);
