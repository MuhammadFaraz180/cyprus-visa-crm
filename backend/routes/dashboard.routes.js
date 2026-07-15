const express = require('express');
const router = express.Router();
const dashboard = require('../controllers/dashboard.controller');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.get('/', authenticateToken, requireAdmin, dashboard.getDashboardStats);

module.exports = router;
