const {msg} = require("../../../../../config/message");
const {Blog}= require("../models/user.blog.model");
const { User } = require("../../Registration/models/user.model");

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
    //   const blogs = await Blog.find({ userId: user._id  })
    //   .populate("userId","userName")
    //   .sort({ createdAt: -1});
      
    //   if (blogs.length === 0) {
    //     return { message: "No blogs found." };
    //   }

    //   const formattedBlogs = blogs.map(blog => {
    //     return {
    //       _id: blog._id,
    //       userName: blog.userId.userName, 
    //       title: blog.title,
    //       description: blog.description,
    //       image: blog.image,
    //       createdAt: blog.createdAt,
    //       updatedAt: blog.updatedAt,
    //     };
    //   });

    //   return { message: "Blogs fetched successfully.", data: formattedBlogs };
    

    const blogs = await Blog.find({ userId: user._id })
      .populate("userId", "userName") // Populate userName from the User model
      .sort({ createdAt: -1 }); // Sort blogs by creation date (most recent first)

    // If no blogs found, return an appropriate message
    if (blogs.length === 0) {
      return { message: "No blogs found." };
    }

    // Format the blog data to match the desired response structure
    const formattedBlogs = blogs.map(blog => ({
      _id: blog._id,
      userName: blog.userId.userName, // Extract userName from the populated userId
      title: blog.title,
      description: blog.description,
      image: blog.image,
      createdAt: blog.createdAt,
      updatedAt: blog.updatedAt,
    }));

    return { message: "Blogs fetched successfully.", data: formattedBlogs };


  };

const getBlogByUserName = async (userName)=>{


    const user = await User.findOne({ userName: userName });

    if (!user) {
      return { message: "User not found." };
    }

    // Find all blogs posted by the user (using userId)
    const blogs = await Blog.find({ userId: user._id })
      .populate("userId", "_id") // Populate only the userId (_id) field
      .sort({ createdAt: -1 });

    if (blogs.length === 0) {
      return { message: "No blogs found for this user." };
    }

    return { message: "Blogs fetched successfully.", data: blogs };

}


module.exports={
    submitBlog,
    getBlog,
    getBlogByUserName,
}