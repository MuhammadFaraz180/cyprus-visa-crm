const express = require('express');
const router = express.Router();
const uni = require('../controllers/university.controller');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.get('/featured', uni.getFeaturedUniversities);
router.get('/all', uni.getAllActiveUniversities);
router.get('/public/:slug', uni.getUniversityBySlug);

router.post('/', authenticateToken, requireAdmin, uni.createUniversity);
router.get('/', authenticateToken, requireAdmin, uni.getUniversities);
router.put('/:id', authenticateToken, requireAdmin, uni.updateUniversity);
router.delete('/:id', authenticateToken, requireAdmin, uni.deleteUniversity);

module.exports = router;
