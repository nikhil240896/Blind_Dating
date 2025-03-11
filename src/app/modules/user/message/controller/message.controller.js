const {
    getMessages,
    chatList,
    getUnreadMessageSenders } = require("../business/message.business");


exports.chatList = async (req) => await chatList(req.user);
exports.getMessages = async (req) => await getMessages(req.user, req.query);
exports.getUnreadMessageSenders = async (req) => await getUnreadMessageSenders(req.user);
