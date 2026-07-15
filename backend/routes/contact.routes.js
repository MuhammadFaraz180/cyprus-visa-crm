const express = require('express');
const router = express.Router();
const contact = require('../controllers/contact.controller');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.post('/', contact.createContact);
router.get('/', authenticateToken, requireAdmin, contact.getContacts);
router.put('/:id/read', authenticateToken, requireAdmin, contact.markAsRead);
router.delete('/:id', authenticateToken, requireAdmin, contact.deleteContact);

module.exports = router;
