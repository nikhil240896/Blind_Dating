const { msg } = require("../../../../../../config/message");
const { Notification } = require("../model/notification.model");


const getAllNotifications = async (user) => {

    const notifications = await Notification.find({ restaurantId: user._id }).sort({ createdAt : -1 });
  
    if (!notifications || notifications.length === 0) {
      return { message: "No notification found." }
    }
  
    return {
      message: msg.success,
      data: notifications,
    }
  }


  module.exports = {
    getAllNotifications,
  };