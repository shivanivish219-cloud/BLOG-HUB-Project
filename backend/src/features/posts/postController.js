import Post from './postModel.js';
import Author from '../authors/authorModel.js';
import Category from '../categories/categoryModel.js';
import Comment from '../comments/commentModel.js';

// ========================
// CREATE POST
// ========================
export const createPost = async (req, res) => {
  try {
    const { title, content, excerpt, author, category, tags, featuredImage } = req.body;
    
    if (!title || !content || !author || !category) {
      return res.status(400).json({
        success: false,
        message: 'Title, content, author, and category are required'
      });
    }
    
    const authorExists = await Author.findById(author);
    if (!authorExists) {
      return res.status(404).json({
        success: false,
        message: 'Author not found'
      });
    }
    
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }
    
    const newPost = new Post({
      title,
      content,
      excerpt,
      author,
      category,
      tags: tags || [],
      featuredImage
    });
    
    await newPost.save();
    await newPost.populate('author');
    await newPost.populate('category');
    
    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: newPost
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating post',
      error: error.message
    });
  }
};

// ========================
// GET ALL POSTS WITH FILTERS
// ========================
export const getAllPosts = async (req, res) => {
  try {
    const {
      category,
      author,
      isPublished = true,
      isFeatured,
      tags,
      search,
      page = 1,
      limit = 10,
      sortBy = 'createdAt'
    } = req.query;
    
    let filter = {};
    
    if (category) {
      const cat = await Category.findOne({
        $or: [
          { name: category },
          { slug: category }
        ]
      });
      if (cat) {
        filter.category = cat._id;
      }
    }
    
    if (author) {
      const aut = await Author.findOne({ name: new RegExp(author, 'i') });
      if (aut) {
        filter.author = aut._id;
      }
    }
    
    if (isPublished !== undefined) {
      filter.isPublished = isPublished === 'true' || isPublished === true;
    }
    
    if (isFeatured !== undefined) {
      filter.isFeatured = isFeatured === 'true' || isFeatured === true;
    }
    
    if (tags) {
      const tagArray = tags.split(',').map(t => t.trim().toLowerCase());
      filter.tags = { $in: tagArray };
    }
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } }
      ];
    }
    
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;
    
    let sortObj = {};
    if (sortBy === 'latest') {
      sortObj.createdAt = -1;
    } else if (sortBy === 'views') {
      sortObj.views = -1;
    } else {
      sortObj.createdAt = -1;
    }
    
    const posts = await Post.find(filter)
      .populate('author', 'name email bio profileImage')
      .populate('category', 'name slug color')
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum);
    
    const totalPosts = await Post.countDocuments(filter);
    
    res.status(200).json({
      success: true,
      data: posts,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(totalPosts / limitNum),
        totalPosts,
        limit: limitNum
      }
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching posts',
      error: error.message
    });
  }
};

// ========================
// GET SINGLE POST
// ========================
export const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const post = await Post.findById(id)
      .populate('author', 'name email bio profileImage')
      .populate('category', 'name slug color')
      .populate({
        path: 'comments',
        model: 'Comment',
        match: { isApproved: true },
        select: 'text authorName authorEmail createdAt'
      });
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }
    
    post.views += 1;
    await post.save();
    
    res.status(200).json({
      success: true,
      data: post
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching post',
      error: error.message
    });
  }
};

// ========================
// UPDATE POST
// ========================
export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const allowedFields = [
      'title', 'content', 'excerpt', 'category', 'tags',
      'featuredImage', 'metaDescription', 'isFeatured', 'isPublished'
    ];
    
    const updates = {};
    allowedFields.forEach(field => {
      if (updateData[field] !== undefined) {
        updates[field] = updateData[field];
      }
    });
    
    const post = await Post.findByIdAndUpdate(id, updates, { new: true })
      .populate('author')
      .populate('category');
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: post
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating post',
      error: error.message
    });
  }
};

// ========================
// DELETE POST
// ========================
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    
    const post = await Post.findByIdAndDelete(id);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }
    
    await Comment.deleteMany({ post: id });
    
    res.status(200).json({
      success: true,
      message: 'Post deleted successfully'
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting post',
      error: error.message
    });
  }
};
