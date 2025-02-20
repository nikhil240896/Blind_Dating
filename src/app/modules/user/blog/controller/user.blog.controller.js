// const{
//     submitBlog,
//     getBlog,
//     getBlogByUserName,
//     updateBlog,
//     deleteBlog,
// }=require("../buisness/user.blog.buisness");

// exports.submitBlog = async (req) => await submitBlog(req.body, req.user);
// exports.getBlog = async (req) => await getBlog(req.user);
// exports.getBlogByUserName= async (req) => await getBlogByUserName(req.user);  

const BlogPost = require('../models/user.blog.model');

const blogController = {
  // Create a new blog post 
//   createPost: async (req, res) => {
//     try {
//       const { title, content, image } = req.body;

//       const blogPost = new BlogPost({
//         title,
//         content,
//         author: req.user.id,
//         image,
//         publishedAt: new Date()
//       });

//       await blogPost.save();
//       res.status(201).json(blogPost);
//     } catch (error) {
//       res.status(400).json({ error: error.message });
//     }
//   },



createPost: async (req, res) => {
    try {
      console.log('Request body:', req.body);  // Log the request body
      const { title, content, image } = req.body;
      
      console.log('Image data:', image);  // Log the image data
      console.log('Image type:', typeof image);  // Log the type of image data
      
      // Handle image if it's an array
      const imageUrl = Array.isArray(image) ? image[0] : image;
      console.log('Processed imageUrl:', imageUrl);  // Log the processed URL
  
      const blogPost = new BlogPost({
        title,
        content,
        author: req.user._id,
        image: imageUrl,
        publishedAt: new Date()
      });
  
      await blogPost.save();
      res.status(201).json(blogPost);
    } catch (error) {
      console.error('Error details:', error);  // Log the full error
      if (error.name === 'ValidationError') {
        return res.status(400).json({
          error: 'Validation Error',
          details: Object.values(error.errors).map(err => err.message)
        });
      }
      res.status(400).json({ error: error.message });
    }
  },

  // Get all blog posts
  getAllPosts: async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      
      const posts = await BlogPost.find()
        .populate('author', 'firstName lastName userName profile')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);
      
      const total = await BlogPost.countDocuments();
      
      res.json({
        posts,
        page,
        totalPages: Math.ceil(total / limit),
        totalPosts: total
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get a single blog post
  getPost: async (req, res) => {
    try {
      const post = await BlogPost.findById(req.params.id)
        .populate('author', 'firstName lastName userName profile');
      
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }
      
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Update a blog post
  updatePost: async (req, res) => {
    try {
      const { title, content, image } = req.body;
      console.log('Request body:', req.body); 


      const post = await BlogPost.findById(req.params.id);
      
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }

      post.title = title || post.title;
      post.content = content || post.content;
      post.image = image || post.image;

      await post.save();
      res.json(post);
    } catch (error) {
        console.error('Error:', error);  
      res.status(400).json({ error: error.message });
    }
  },

  // Delete a blog post
  deletePost: async (req, res) => {
    try {
      const post = await BlogPost.findByIdAndDelete(req.params.id);
      
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }
      
      res.json({ message: 'Post deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = blogController;