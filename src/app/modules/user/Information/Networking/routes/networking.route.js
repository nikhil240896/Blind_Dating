let express = require('express');
let router = express.Router();
const {wrapAsync}= require("../../.././../../helpers/router.helper");
const {
    userAuthenticate,
    creatorAuthenticate,
    authuthenticate,
  } = require("../../../../../middleware/jwt.middleware");
  
const {
    submitNetworking,
    getNetworking,
    updateNetworking,
    deleteNetworking,
} = require("../controller/networking.controller");

router.post("/submitNetworking", userAuthenticate , wrapAsync(submitNetworking) );
router.get("/getNetworking", userAuthenticate, wrapAsync(getNetworking) );
router.put("/updateNetworking", userAuthenticate , wrapAsync(updateNetworking) );
router.delete ("/deleteNetworking", userAuthenticate , wrapAsync(deleteNetworking) );
module.exports=router;