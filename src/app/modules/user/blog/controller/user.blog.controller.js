const{
    submitBlog,
    getBlog,
    updateBlog,
    deleteBlog,
}=require("../buisness/user.blog.buisness");

exports.submitBlog = async (req) => await submitBlog(req.body, req.user);