// models/commentdb.js
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  votersname: { // Optional, if you want to store which voter made the comment
    type:String,
        require:true
  },
  comment: {
    type: String,
    required: true,
    trim: true
  },
  datePosted: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('commentsdb', commentSchema);
