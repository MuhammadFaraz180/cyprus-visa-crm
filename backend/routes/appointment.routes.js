const express = require('express');
const router = express.Router();
const appointment = require('../controllers/appointment.controller');
const { authenticateToken } = require('../middleware/auth');

router.post('/', authenticateToken, appointment.createAppointment);
router.get('/', authenticateToken, appointment.getAppointments);
router.put('/:id', authenticateToken, appointment.updateAppointment);
router.delete('/:id', authenticateToken, appointment.deleteAppointment);

module.exports = router;
