const{
    submitNetworking,
    getNetworking,
    updateNetworking,
    deleteNetworking,
} = require('../buisness/networking.buisness');

exports.submitNetworking = async (req) => await submitNetworking(req.body, req.user);
exports.getNetworking = async (req) => await getNetworking(req.user, req.body);
exports.updateNetworking = async (req) => await updateNetworking(req.user, req.body);
exports.deleteNetworking = async (req) => await deleteNetworking(req.user, req.query);