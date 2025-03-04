let express  = require ("express");
let router = express.Router();
const {wrapAsync}=require("../../../../../helpers/router.helper");
const {
    userAuthenticate,
    creatorAuthenticate,
    authuthenticate,
} = require("../../../../../middleware/jwt.middleware");

const{
    submitUserInterest,
    getUserInterest,
    updateUserInterest,
    deleteUserInterest,
} = require("../controller/interest.controller");

router.post("/submitUserInterest", userAuthenticate, wrapAsync(submitUserInterest));
router.get("/getUserInterest", userAuthenticate, wrapAsync(getUserInterest));
router.put("/updateUserInterest", userAuthenticate, wrapAsync(updateUserInterest));
router.delete ("/deleteUserInterest", userAuthenticate, wrapAsync(deleteUserInterest));

module.exports=router;