
import express from 'express';
import Comment from './commentModel.js';
import Post from '../posts/postModel.js';

const router = express.Router();

router.get('/post/:postId', async (req, res) => {
  try {
    const { postId } = req.params;
    
    const comments = await Comment.find({
      post: postId,
      isApproved: true
    }).sort({ createdAt: -1 });
    
    res.json({ success: true, data: comments });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { text, authorName, authorEmail, post } = req.body;
    
    if (!text || !authorName || !authorEmail || !post) {
      return res.status(400).json({
        success: false,
        message: 'All fields required'
      });
    }
    
    const postExists = await Post.findById(post);
    if (!postExists) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }
    
    const comment = new Comment({
      text,
      authorName,
      authorEmail,
      post,
      isApproved: false
    });
    
    await comment.save();
    
    res.status(201).json({
      success: true,
      message: 'Comment added',
      data: comment
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!comment) {
      return res.status(404).json({ success: false, message: 'Not found' });
    }
    res.json({ success: true, data: comment });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
