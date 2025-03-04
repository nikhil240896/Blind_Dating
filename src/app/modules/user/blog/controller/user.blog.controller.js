const { msg } = require("../../../../../config/message")
const BlogPost = require('../models/user.blog.model');

const blogController = {

  createPost: async (req, res) => {
    try {
      console.log('Request body:', req.body);  // Log the request body
      const { title, aboutAuthor,content, image } = req.body;

      console.log('Image data:', image);  // Log the image data
      console.log('Image type:', typeof image);  // Log the type of image data

      // Handle image if it's an array
      const imageUrl = Array.isArray(image) ? image[0] : image;
      console.log('Processed imageUrl:', imageUrl);  // Log the processed URL

      const blogPost = new BlogPost({
        title,
        aboutAuthor,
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
      const { title, aboutAuthor, content, image } = req.body;
      console.log('Request body:', req.body);


      const post = await BlogPost.findById(req.params.id);

      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }

      post.title = title || post.title;
      post.aboutAuthor = aboutAuthor || post.aboutAuthor;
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
  },

  uploadImage: async (req, res) => {
    try {
      let files = req.files
      let image = [];
      for (let i = 0; i < files.images.length; i++) {
        image.push(files.images[i].location);
      }
      res.status(200).json({
        msg: msg.success,
        data: image,
      }) ;
    } catch (error) {
      res.status(500).json({ message : error.message })
    }
  }
}


module.exports = blogController;