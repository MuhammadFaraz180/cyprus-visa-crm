const express = require('express');
const router = express.Router();
const auth = require('../controllers/auth.controller');
const { authenticateToken } = require('../middleware/auth');

router.post('/login', auth.loginAdmin);
router.post('/agent/login', auth.loginAgent);
router.get('/profile', authenticateToken, auth.getProfile);
router.put('/profile', authenticateToken, auth.updateProfile);
router.post('/logout', authenticateToken, auth.logout);

module.exports = router;
