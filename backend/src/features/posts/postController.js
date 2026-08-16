import mongoose from "mongoose";
import Post from "./postModel.js";
import Author from "../authors/authorModel.js";
import Category from "../categories/categoryModel.js";
import Comment from "../comments/commentModel.js";

// ========================
// CREATE POST
// ========================
export const createPost = async (req, res) => {
  try {
    const { title, content, excerpt, author, category, tags, featuredImage } =
      req.body;

    if (!title || !content || !author || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, content, author, and category are required",
      });
    }

    const authorExists = await Author.findById(author);
    if (!authorExists) {
      return res.status(404).json({
        success: false,
        message: "Author not found",
      });
    }

    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const newPost = new Post({
      title,
      content,
      excerpt,
      author,
      category,
      tags: tags || [],
      featuredImage,
    });

    await newPost.save();
    await newPost.populate("author");
    await newPost.populate("category");

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: newPost,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating post",
      error: error.message,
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
      isPublished,
      isFeatured,
      tags,
      search,
      sortBy = "createdAt",

      // Pagination
      // page = 1,
      // limit = 10,
      page = 1,
      offset,
      limit = 10,
    } = req.query;

    // =========================
    // BUILD FILTER
    // =========================

    const filter = {};

    // Published
    if (isPublished !== undefined && isPublished !== "") {
      filter.isPublished = isPublished === "true";
    }

    // Featured
    if (isFeatured !== undefined && isFeatured !== "") {
      filter.isFeatured = isFeatured === "true";
    }

    // Category
    if (category) {
      const cat = await Category.findOne({
        $or: [{ name: category }, { slug: category }],
      });

      if (cat) {
        filter.category = cat._id;
      }
    }

    // Author
    if (author) {
      const aut = await Author.findOne({
        name: new RegExp(author, "i"),
      });

      if (aut) {
        filter.author = aut._id;
      }
    }

    // Tags
    if (tags) {
      const tagArray = tags.split(",").map((tag) => tag.trim().toLowerCase());

      filter.tags = {
        $in: tagArray,
      };
    }

    // Search
    if (search) {
      filter.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          excerpt: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // =========================
    // PAGINATION VALIDATION
    // =========================

    let pageNumber = parseInt(page, 10);
    let limitNumber = parseInt(limit, 10);

    if (isNaN(pageNumber) || pageNumber < 1) {
      pageNumber = 1;
    }

    if (isNaN(limitNumber) || limitNumber < 1) {
      limitNumber = 10;
    }

    // Prevent very large requests
    if (limitNumber > 50) {
      limitNumber = 50;
    }

    // =========================
    // CALCULATE SKIP
    // =========================

    // const skip = (pageNumber - 1) * limitNumber;

    let skip;

    if (offset !== undefined) {
      let offsetNumber = parseInt(offset, 10);

      if (isNaN(offsetNumber) || offsetNumber < 0) {
        offsetNumber = 0;
      }

      skip = offsetNumber;
    } else {
      skip = (pageNumber - 1) * limitNumber;
    }

    // =========================
    // SORT
    // =========================

    let sort = {
      createdAt: -1,
      _id: -1,
    };

    if (sortBy === "views") {
      sort = {
        views: -1,
        _id: -1,
      };
    }

    // =========================
    // GET POSTS + TOTAL
    // =========================

    const [posts, totalPosts] = await Promise.all([
      Post.find(filter)
        .populate("author", "name email bio profileImage")
        .populate("category", "name slug color")
        .sort(sort)
        .skip(skip)
        .limit(limitNumber),

      Post.countDocuments(filter),
    ]);

    // =========================
    // TOTAL PAGES
    // =========================

    const totalPages = Math.ceil(totalPosts / limitNumber);

    // =========================
    // RESPONSE
    // =========================

    res.status(200).json({
      success: true,

      data: posts,

      pagination: {
        currentPage: pageNumber,

        limit: limitNumber,

        totalPosts,

        totalPages,

        hasNextPage: pageNumber < totalPages,

        hasPreviousPage: pageNumber > 1,
      },
    });
  } catch (error) {
    console.error("Error fetching posts:", error);

    res.status(500).json({
      success: false,
      message: "Error fetching posts",
      error: error.message,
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
      .populate("author", "name email bio profileImage")
      .populate("category", "name slug color")
      .populate({
        path: "comments",
        model: "Comment",
        match: { isApproved: true },
        select: "text authorName authorEmail createdAt",
      });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    post.views += 1;
    await post.save();

    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching post",
      error: error.message,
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
      "title",
      "content",
      "excerpt",
      "category",
      "tags",
      "featuredImage",
      "metaDescription",
      "isFeatured",
      "isPublished",
    ];

    const updates = {};
    allowedFields.forEach((field) => {
      if (updateData[field] !== undefined) {
        updates[field] = updateData[field];
      }
    });

    const post = await Post.findByIdAndUpdate(id, updates, { new: true })
      .populate("author")
      .populate("category");

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Post updated successfully",
      data: post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating post",
      error: error.message,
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
        message: "Post not found",
      });
    }

    await Comment.deleteMany({ post: id });

    res.status(200).json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting post",
      error: error.message,
    });
  }
};
