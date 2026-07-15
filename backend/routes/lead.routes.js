const express = require('express');
const router = express.Router();
const lead = require('../controllers/lead.controller');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Public route for lead submission
router.post('/', lead.createLead);

// Protected routes
router.get('/', authenticateToken, requireAdmin, lead.getLeads);
router.get('/export', authenticateToken, requireAdmin, lead.exportLeads);
router.get('/:id', authenticateToken, lead.getLeadById);
router.put('/:id', authenticateToken, lead.updateLead);
router.delete('/:id', authenticateToken, requireAdmin, lead.deleteLead);
router.put('/:id/assign', authenticateToken, requireAdmin, lead.assignLead);
router.post('/:id/notes', authenticateToken, lead.addNote);

module.exports = router;
