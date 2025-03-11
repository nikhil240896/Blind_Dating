const {
  getCountries,
  getState,
  getCity,
  uploadDataFromCsv,
  uploadRestaurantFromCsv,
  sendOTP,
  verifyOTP,
  login,
  userNameCheck,
  resetPassword,
  verifyResetOtp,
  userProfile,
  resendOTP,
  updateUserProfile,
  calculateTimeStamp,
} = require("../business/user.buisness");

exports.getCountries = async () => await getCountries();
exports.getState = async (req) => await getState(req.query);
exports.getCity = async (req) => await getCity(req.query);

exports.uploadDataFromCsv = async (req) => await uploadDataFromCsv(req.files);
exports.uploadRestaurantFromCsv = async (req) => await uploadRestaurantFromCsv(req.files);


exports.sendOTP = async (req) => await sendOTP(req.body);
exports.verifyOTP = async (req) => await verifyOTP(req.body);
exports.login = async (req) => await login(req.body);
exports.resendOTP = async (req) => await resendOTP(req.body);
exports.userNameCheck = async (req) => await userNameCheck(req.body);
exports.resetPassword = async (req) => await resetPassword(req.body);
exports.verifyResetOtp = async (req) => await verifyResetOtp(req.body);
exports.userProfile = async (req) => await userProfile(req.user);
exports.updateUserProfile = async (req) => await updateUserProfile(req.user, req.body);
exports.calculateTimeStamp = async (req) => await calculateTimeStamp();
