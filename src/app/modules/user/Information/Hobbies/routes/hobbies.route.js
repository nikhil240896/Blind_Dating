let express  = require ("express");
let router = express.Router();
const {wrapAsync}=require("../../../../../helpers/router.helper");
const {
    userAuthenticate,
    creatorAuthenticate,
    authuthenticate,
}=require("../../../../../middleware/jwt.middleware");

const{
    submitHobbies,
    getHobbies,
    updateHobbies,
    deleteHobbies,
}=require("../controller/hobbies.controller");

router.post("/submitHobbies", userAuthenticate, wrapAsync(submitHobbies));
router.get("/getHobbies", userAuthenticate, wrapAsync(getHobbies));
router.put("/updateHobbies", userAuthenticate, wrapAsync(updateHobbies));
router.delete ("/deleteHobbies", userAuthenticate, wrapAsync(deleteHobbies));
module.exports=router;