const express = require('express');
const router = express.Router();
const agent = require('../controllers/agent.controller');
const { authenticateToken, requireAdmin, requireAgent } = require('../middleware/auth');

router.post('/', authenticateToken, requireAdmin, agent.createAgent);
router.get('/', authenticateToken, requireAdmin, agent.getAgents);
router.get('/my-leads', authenticateToken, requireAgent, agent.getAgentLeads);
router.get('/:id', authenticateToken, requireAdmin, agent.getAgentById);
router.put('/:id', authenticateToken, requireAdmin, agent.updateAgent);
router.delete('/:id', authenticateToken, requireAdmin, agent.deleteAgent);

module.exports = router;
