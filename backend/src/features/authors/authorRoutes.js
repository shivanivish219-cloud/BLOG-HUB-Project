

import express from 'express';
import Author from './authorModel.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const authors = await Author.find({ isActive: true });
    res.json({ success: true, data: authors });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, email, bio, profileImage } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name and email are required' 
      });
    }
    
    const author = new Author({ name, email, bio, profileImage });
    await author.save();
    
    res.status(201).json({
      success: true,
      message: 'Author created',
      data: author
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) {
      return res.status(404).json({ success: false, message: 'Not found' });
    }
    res.json({ success: true, data: author });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const author = await Author.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!author) {
      return res.status(404).json({ success: false, message: 'Not found' });
    }
    res.json({ success: true, data: author });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Author.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
