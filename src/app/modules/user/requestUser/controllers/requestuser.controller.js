const {
    sendOrUpdateRequest,
    sentRequestTo,
    unsendRequest,
    gotRequestFrom,
    checkStatusForChatting
} = require("../business/requestuser.business");

exports.sendOrUpdateRequest = async (req) => await sendOrUpdateRequest(req.user, req.body);
exports.sentRequestTo = async (req) => await sentRequestTo(req.user);
exports.unsendRequest = async (req) => await unsendRequest(req.user, req.params);
exports.gotRequestFrom = async (req) => await gotRequestFrom(req.user);
exports.checkStatusForChatting = async (req) => await checkStatusForChatting(req.user, req.params);
