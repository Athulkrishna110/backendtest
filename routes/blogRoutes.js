const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
    createBlog,
    getAllBlogs,
    getSingleBlog,
    updateBlog,
    deleteBlog,
    addComment
} = require('../controllers/blogController');

// Get all blogs
router.get('/', getAllBlogs);

// Get single blog
router.get('/:id', getSingleBlog);

// Create blog
router.post('/', protect, createBlog);

// Update blog
router.put('/:id', protect, updateBlog);

// Delete blog
router.delete('/:id', protect, deleteBlog);

// Add comment
router.post('/:id/comments', protect, addComment);

module.exports = router;