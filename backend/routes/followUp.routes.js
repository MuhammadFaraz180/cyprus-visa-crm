const express = require('express');
const router = express.Router();
const followUp = require('../controllers/followUp.controller');
const { authenticateToken } = require('../middleware/auth');

router.post('/', authenticateToken, followUp.createFollowUp);
router.get('/', authenticateToken, followUp.getFollowUps);
router.put('/:id', authenticateToken, followUp.updateFollowUp);
router.delete('/:id', authenticateToken, followUp.deleteFollowUp);

module.exports = router;
