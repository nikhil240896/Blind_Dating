const { getAllNotifications } = require("../business/notification.business");

exports.getAllNotifications = async (req) => await getAllNotifications(req.user);

