const { User } = require("../modules/user/Registration/models/user.model");
const { admin_Restaurant } = require("../modules/admin/restaurant/login_restaurant/model/restaurant.model");
const { msg } = require("../../config/message");
const { errorHandler } = require("../helpers/errorHandling.helper");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const secret = process.env.secret_token;

//User authentication
exports.userAuthenticate = async (req, res, next) => {
  try {
    const auth = req.header("Authorization");
    if (!auth) throw msg.unauthorisedRequest;
    const token = auth.substr(auth.indexOf(" ") + 1);
    let decoded = jwt.verify(token, secret);
    const user = await User.findById(decoded._id);
    if (!user || user.roleId != 0 || user.isDeleted == true)
      throw msg.unauthorisedRequest;
    user.id = user._id.toString();
    req.user = user;
    return next();
  } catch (err) {
    const error = errorHandler(err, 401);
    return res.status(error.status).send(error);
  }
};

exports.authuthenticate = async (req, res, next) => {
  try {
    const auth = req.header("Authorization");
    if (!auth) throw msg.unauthorisedRequest;
    const token = auth.substr(auth.indexOf(" ") + 1);
    let decoded = jwt.verify(token, secret);
    const user = await User.findById(decoded._id);
    if (!user || user.isDeleted == true) throw msg.unauthorisedRequest;
    user.id = user._id.toString();
    req.user = user;
    return next();
  } catch (err) {
    const error = errorHandler(err, 401);
    return res.status(error.status).send(error);
  }
};

exports.adminAuthenticate = async (req, res, next) => {
  try {
    const auth = req.header("Authorization");
    if (!auth) throw msg.unauthorisedRequest;
    const token = auth.substr(auth.indexOf(" ") + 1);
    let decoded = jwt.verify(token, secret);
    const user = await User.findById(decoded._id);
    if (!user || user.roleId != 1 || user.isDeleted == true)
      throw msg.unauthorisedRequest;
    user.id = user._id.toString();
    req.user = user;
    return next();
  } catch (err) {
    const error = errorHandler(err, 401);
    return res.status(error.status).send(error);
  }
};


exports.restaurantAuthenticate = async (req, res, next) => {
  try {
    const auth = req.header("Authorization");
    if (!auth) throw msg.unauthorisedRequest;
    const token = auth.substr(auth.indexOf(" ") + 1);
    let decoded = jwt.verify(token, secret);
    const user = await admin_Restaurant.findById(decoded._id);
    if (!user || user.roleId != 2)
      throw msg.unauthorisedRequest;
    user.id = user._id.toString();
    req.user = user;
    return next();
  } catch (err) {
    const error = errorHandler(err, 401);
    return res.status(error.status).send(error);
  }
};