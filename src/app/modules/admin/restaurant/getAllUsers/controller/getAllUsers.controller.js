const { getAllUsers, findUserByUsername, blockUser } = require("../business/getAllUsers.business");

exports.getAllUsers = async (req) => await getAllUsers(req.query);
exports.findUserByUsername = async (req) => await findUserByUsername(req.user, req.body);
exports.blockUser = async (req) => await blockUser(req.user, req.body);