const {
    submitUserData
}= require("../business/personal.information.business")

exports.submitUserData= async(req) => await submitUserData(req.body); 
