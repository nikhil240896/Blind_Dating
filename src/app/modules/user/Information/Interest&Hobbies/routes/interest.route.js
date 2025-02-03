let express  = require ("express");
let router = express.Router();
const {wrapAsync}=require("../../../../../helpers/router.helper");
const {
    userAuthenticate,
    creatorAuthenticate,
    authuthenticate,
}=require("../../../../../middleware/jwt.middleware");

const{
    submitUserInterest,
    getUserInterest,
}=require("../controller/interest.controller");

router.post("/submitUserInterest", userAuthenticate, wrapAsync(submitUserInterest));
router.get("/getUserInterest", userAuthenticate, wrapAsync(getUserInterest));
module.exports=router;