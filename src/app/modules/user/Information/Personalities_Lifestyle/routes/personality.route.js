let express  = require ("express");
let router = express.Router();
const {wrapAsync}=require("../../../../../helpers/router.helper");
const {
    userAuthenticate,
    creatorAuthenticate,
    authuthenticate,
}=require("../../../../../middleware/jwt.middleware");

const{
    submitPersonality,
    getPersonality,
    updatePersonality,
    deletePersonality,
}=require("../controller/personality.controller");

router.post("/submitPersonality", userAuthenticate, wrapAsync(submitPersonality));
router.get("/getPersonality", userAuthenticate, wrapAsync(getPersonality));
router.put("/updatePersonality", userAuthenticate, wrapAsync(updatePersonality));
router.delete ("/deletePersonality", userAuthenticate, wrapAsync(deletePersonality));

module.exports=router;
