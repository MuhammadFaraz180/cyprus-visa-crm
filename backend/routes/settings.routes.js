const express = require('express');
const router = express.Router();
const settings = require('../controllers/settings.controller');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.get('/', settings.getSettings);
router.put('/', authenticateToken, requireAdmin, settings.updateSettings);

module.exports = router;
