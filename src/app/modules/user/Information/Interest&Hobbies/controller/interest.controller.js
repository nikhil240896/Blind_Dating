const {
  submitUserInterest,
  getUserInterest,
  updateUserInterest,
  deleteUserInterest,
} = require("../business/interest.buisness");

exports.submitUserInterest = async (req) =>  await submitUserInterest(req.body, req.user);
exports.getUserInterest = async (req) =>  await getUserInterest(req.user, req.body);
exports.updateUserInterest = async (req) => await updateUserInterest(req.user , req.body);
exports.deleteUserInterest = async(req)=> await deleteUserInterest(req.user , req.query);