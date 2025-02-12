const{
    submitBlog,
    getBlog,
    getBlogByUserName,
    updateBlog,
    deleteBlog,
}=require("../buisness/user.blog.buisness");

exports.submitBlog = async (req) => await submitBlog(req.body, req.user);
exports.getBlog = async (req) => await getBlog(req.user);
exports.getBlogByUserName= async (req) => await getBlog(req.user);