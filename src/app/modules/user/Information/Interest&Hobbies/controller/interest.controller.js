const{
    submitUserInterest
}=require("../business/interest.buisness");

exports.submitUserInterest = async (req)=>await submitUserInterest(req.body);
