let express  = require ("express");
let router = express.Router();

const { wrapAsync }=require("../../../../helpers/router.helper");
const { userAuthenticate } = require("../../../../middleware/jwt.middleware");

const { 
    sendOrUpdateRequest, 
    sentRequestTo, 
    unsendRequest, 
    gotRequestFrom, 
    checkStatusForChatting 
} = require("../controllers/requestuser.controller");

router.post("/sendOrUpdateRequest", userAuthenticate, wrapAsync(sendOrUpdateRequest));
router.get("/sentRequestTo", userAuthenticate, wrapAsync(sentRequestTo));
router.get("/unsendRequest/:id", userAuthenticate, wrapAsync(unsendRequest));
router.get("/gotRequestFrom", userAuthenticate, wrapAsync(gotRequestFrom));
router.get("/checkStatusForChatting/:id", userAuthenticate, wrapAsync(checkStatusForChatting));

module.exports = router;