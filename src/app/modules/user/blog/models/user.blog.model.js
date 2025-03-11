const mongoose = require('mongoose');

const blogPostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    // trim: true
  },
  aboutAuthor: {
    type: String,
    required: true,
    // trim: true
  },

  content: {
    type: String,
    // required: true
  },
  author: {
    type: String,
    // required: true
  },
  image: {
    type: String,
    required: false,
    validate: {
      validator: function (v) {
        // Basic URL validation
        return !v || /^https?:\/\/.+/.test(v);
      },
      message: props => `${props.value} is not a valid image URL!`
    }
  },
  publishedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('BlogPost', blogPostSchema);