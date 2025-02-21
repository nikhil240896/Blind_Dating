const {upload}= require("../../../../util/s3")
const {wrapAsync} = require("../../../../helpers/router.helper")
const{
    userAuthenticate,
    creatorAuthenticate,
    authuthenticate,
    adminAuthenticate
}= require("../../../../middleware/jwt.middleware");
 

const express = require('express');
const router = express.Router();
const blogController = require('../controller/user.blog.controller');


//USER

router.get('/getBlog', authuthenticate, blogController.getAllPosts);
router.get('/getBlog/:id', authuthenticate, blogController.getPost);

//ADMIN
router.post('/submitBlog', adminAuthenticate, blogController.createPost);
// router.get('/getBlog', adminAuthenticate, blogController.getAllPosts);
// router.get('/getBlog/:id', adminAuthenticate, blogController.getPost);
router.put('/updatePosts/:id', adminAuthenticate,blogController.updatePost);
router.delete('/deletePosts/:id', adminAuthenticate, blogController.deletePost);  
router.post(
    "/uploadImage",
    upload("communitymeet").fields([
      { name: "images", maxCount: 10 },
      // { name: "profile", maxCount: 1 },
    ]),
    blogController.uploadImage
  );
module.exports = router;