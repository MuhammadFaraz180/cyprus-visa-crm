const pool = require('../config/database');

exports.createAppointment = async (req, res) => {
  try {
    const { lead_id, title, description, appointment_date, location } = req.body;
    if (!lead_id || !title || !appointment_date) {
      return res.status(400).json({ error: 'Lead ID, title, and appointment date are required' });
    }
    const [result] = await pool.query(
      'INSERT INTO appointments (lead_id, user_id, user_type, title, description, appointment_date, location) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [lead_id, req.user.id, req.user.role, title, description || null, appointment_date, location || null]
    );
    res.status(201).json({ message: 'Appointment scheduled', id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getAppointments = async (req, res) => {
  try {
    let query = 'SELECT a.*, l.full_name as lead_name, l.phone as lead_phone FROM appointments a JOIN leads l ON a.lead_id = l.id';
    const params = [];
    if (req.user.role === 'agent') {
      query += ' WHERE a.user_id = ? AND a.user_type = "agent"';
      params.push(req.user.id);
    }
    query += ' ORDER BY a.appointment_date ASC';
    const [appointments] = await pool.query(query, params);
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateAppointment = async (req, res) => {
  try {
    const { title, description, appointment_date, location, status } = req.body;
    await pool.query(
      'UPDATE appointments SET title=?, description=?, appointment_date=?, location=?, status=? WHERE id=?',
      [title, description, appointment_date, location, status, req.params.id]
    );
    res.json({ message: 'Appointment updated' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteAppointment = async (req, res) => {
  try {
    await pool.query('DELETE FROM appointments WHERE id = ?', [req.params.id]);
    res.json({ message: 'Appointment deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
