let express = require ("express");
let router = express.Router();
const {wrapAsync}= require("../../../../helpers/router.helper");
const upload = require("../../../upload/image");

const {
    userAuthenticate,
    creatorAuthenticate,
    authuthenticate,
    adminAuthenticate
}= require("../../../../middleware/jwt.middleware");

const { createRating, getUserRatingData }= require("../controller/user.rating.controller");

router.post("/createRating/:id",userAuthenticate, wrapAsync(createRating));
router.get("/getUserRatingData/:id", userAuthenticate, wrapAsync(getUserRatingData));

module.exports=router;