import mongoose from 'mongoose';

const authorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true,
      minlength: 2,
      maxlength: 50
    },
    
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true
    },
    
    bio: {
      type: String,
      maxlength: 500,
      default: ''
    },
    
    profileImage: {
      type: String,
      default: null
    },
    
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

const Author = mongoose.model('Author', authorSchema);
export default Author;
