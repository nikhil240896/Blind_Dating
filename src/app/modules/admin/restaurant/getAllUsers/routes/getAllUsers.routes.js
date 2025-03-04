let express = require('express');
let router = express.Router();
let {wrapAsync} = require('../../../../../helpers/router.helper'); // /helpers/router.helper

const { adminAuthenticate } = require('../../../../../middleware/jwt.middleware');

const {
    getAllUsers,
    findUserByUsername,
    blockUser,
} = require("../controller/getAllUsers.controller");

router.get("/getAllUsers", adminAuthenticate, wrapAsync(getAllUsers));
router.post("/findUserByUsername", adminAuthenticate, wrapAsync(findUserByUsername));
router.post("/blockUser", adminAuthenticate, wrapAsync(blockUser));

module.exports = router;