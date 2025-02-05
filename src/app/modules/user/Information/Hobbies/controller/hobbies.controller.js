const {
  submitHobbies,
  getHobbies,
  updateHobbies,
  deleteHobbies,
} = require("../business/hobbies.buisness");

exports.submitHobbies = async (req) =>  await submitHobbies(req.body, req.user);
exports.getHobbies = async (req) =>  await getHobbies(req.user, req.body);
exports.updateHobbies = async (req) => await updateHobbies(req.user , req.body);
exports.deleteHobbies = async(req)=> await deleteHobbies(req.user , req.query);