const {
  submitPersonality,
  getPersonality,
  updatePersonality,
  deletePersonality,
} = require("../business/personality.buisness");

exports.submitPersonality = async (req) =>  await submitPersonality(req.body, req.user);
exports.getPersonality = async (req) =>  await getPersonality(req.user, req.body);
exports.updatePersonality = async (req) => await updatePersonality(req.user , req.body);
exports.deletePersonality = async(req)=> await deletePersonality(req.user , req.query);