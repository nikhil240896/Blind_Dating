let express  = require ("express");
let router = express.Router();

const { wrapAsync }=require("../../../../helpers/router.helper");
const { userAuthenticate } = require("../../../../middleware/jwt.middleware");

const{ getMessages, chatList } = require("../controller/message.controller");

router.get("/chatList", userAuthenticate, wrapAsync(chatList));
router.get("/getMessages", userAuthenticate, wrapAsync(getMessages));


module.exports = router;