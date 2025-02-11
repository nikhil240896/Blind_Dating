const {msg} = require("../../../../../config/message");
const {Blog}= require("../models/user.blog.model");
const {isValid} = require("../../../../middleware/validator.middleware");

const submitBlog= async(Body,user)=>{
    const { title, description, image } = Body;

  if (!title || !description) {
    throw new Error(msg.MISSING_FIELDS); 
  }

    if (!image || image.length === 0) {
    throw new Error(msg.MISSING_IMAGE); 
  }

    const blogPost = new Blog({
      userId: user._id, 
      title: title,
      description: description,
      image: image, 
    });

    await blogPost.save();
    return { message: msg.BLOG_POSTED };
};

const getBlog = async (user) => {
      const blogs = await Blog.find({ userId: user._id  })
      .populate("userId","userName")
      .sort({ createdAt: -1});
      
      if (blogs.length === 0) {
        return { message: "No blogs found." };
      }

      const formattedBlogs = blogs.map(blog => {
        return {
          _id: blog._id,
          userName: blog.userId.userName, 
          title: blog.title,
          description: blog.description,
          image: blog.image,
          createdAt: blog.createdAt,
          updatedAt: blog.updatedAt,
        };
      });

      return { message: "Blogs fetched successfully.", data: formattedBlogs };
    
  };

module.exports={
    submitBlog,
    getBlog
}