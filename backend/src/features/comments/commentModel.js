import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, 'Comment text is required'],
      minlength: 1,
      maxlength: 1000
    },
    
    authorName: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true,
      maxlength: 50
    },
    
    authorEmail: {
      type: String,
      required: [true, 'Email is required']
    },
    
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Post',
      required: [true, 'Post is required']
    },
    
    isApproved: {
      type: Boolean,
      default: false
    }
  },
  { 
    timestamps: true
  }
);

const Comment = mongoose.model('Comment', commentSchema);
export default Comment;
