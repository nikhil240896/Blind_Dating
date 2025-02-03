const {
  submitUserInterest,
  getUserInterest,
} = require("../business/interest.buisness");

exports.submitUserInterest = async (req) =>  await submitUserInterest(req.body, req.user);
exports.getUserInterest = async (req) =>  await getUserInterest(req.user, req.body);

