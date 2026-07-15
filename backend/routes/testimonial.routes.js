const express = require('express');
const router = express.Router();
const testimonial = require('../controllers/testimonial.controller');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.get('/public', testimonial.getActiveTestimonials);

router.post('/', authenticateToken, requireAdmin, testimonial.createTestimonial);
router.get('/', authenticateToken, requireAdmin, testimonial.getTestimonials);
router.put('/:id', authenticateToken, requireAdmin, testimonial.updateTestimonial);
router.delete('/:id', authenticateToken, requireAdmin, testimonial.deleteTestimonial);

module.exports = router;
