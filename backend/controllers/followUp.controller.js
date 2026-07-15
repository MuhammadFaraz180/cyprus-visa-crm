const pool = require('../config/database');

exports.createFollowUp = async (req, res) => {
  try {
    const { lead_id, reminder_date, reminder_time, call_notes, meeting_notes } = req.body;
    if (!lead_id || !reminder_date) {
      return res.status(400).json({ error: 'Lead ID and reminder date are required' });
    }
    const [result] = await pool.query(
      'INSERT INTO follow_ups (lead_id, user_id, user_type, reminder_date, reminder_time, call_notes, meeting_notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [lead_id, req.user.id, req.user.role, reminder_date, reminder_time || null, call_notes || null, meeting_notes || null]
    );
    res.status(201).json({ message: 'Follow-up scheduled', id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getFollowUps = async (req, res) => {
  try {
    let query = 'SELECT f.*, l.full_name as lead_name, l.phone as lead_phone FROM follow_ups f JOIN leads l ON f.lead_id = l.id';
    const params = [];
    if (req.user.role === 'agent') {
      query += ' WHERE f.user_id = ? AND f.user_type = "agent"';
      params.push(req.user.id);
    }
    query += ' ORDER BY f.reminder_date ASC';
    const [followUps] = await pool.query(query, params);
    res.json(followUps);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateFollowUp = async (req, res) => {
  try {
    const { reminder_date, reminder_time, call_notes, meeting_notes, status } = req.body;
    await pool.query(
      'UPDATE follow_ups SET reminder_date=?, reminder_time=?, call_notes=?, meeting_notes=?, status=? WHERE id=?',
      [reminder_date, reminder_time, call_notes, meeting_notes, status, req.params.id]
    );
    res.json({ message: 'Follow-up updated' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteFollowUp = async (req, res) => {
  try {
    await pool.query('DELETE FROM follow_ups WHERE id = ?', [req.params.id]);
    res.json({ message: 'Follow-up deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
