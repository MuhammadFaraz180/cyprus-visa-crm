const express = require('express');
const router = express.Router();
const blog = require('../controllers/blog.controller');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.get('/public', blog.getPublishedBlogs);
router.get('/public/:slug', blog.getBlogBySlug);

router.post('/', authenticateToken, requireAdmin, blog.createBlog);
router.get('/', authenticateToken, requireAdmin, blog.getBlogs);
router.get('/:id', authenticateToken, requireAdmin, blog.getBlogById);
router.put('/:id', authenticateToken, requireAdmin, blog.updateBlog);
router.delete('/:id', authenticateToken, requireAdmin, blog.deleteBlog);

module.exports = router;
