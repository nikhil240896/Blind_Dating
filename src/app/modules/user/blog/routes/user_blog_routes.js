let express = require ("express");
let router = express.Router();
const {wrapAsync}= require("../../../../helpers/router.helper");
const upload = require("../../../upload/image");

const{
    userAuthenticate,
    creatorAuthenticate,
    authuthenticate,
}= require("../../../../middleware/jwt.middleware");

const{
    submitBlog,
    getBlog,
    updateBlog,
    deleteBlog,
}= require("../controller/user.blog.controller");

router.post("/submitBlog",userAuthenticate, upload, wrapAsync(submitBlog));
router.get("/getBlog", userAuthenticate, wrapAsync(getBlog));
router.put("/updateBlog", userAuthenticate, wrapAsync(updateBlog));
router.delete ("/deleteBlog", userAuthenticate, wrapAsync(deleteBlog));
module.exports=router;