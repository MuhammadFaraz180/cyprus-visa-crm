const bcrypt = require('bcryptjs');
const pool = require('../config/database');
const { logActivity } = require('../utilities/activityLogger');

exports.createAgent = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }
    const [existing] = await pool.query('SELECT id FROM agents WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Agent with this email already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO agents (name, email, password, phone) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, phone || null]
    );
    await logActivity(req.user.id, 'admin', 'agent_created', `Agent "${name}" created`, req.ip);
    res.status(201).json({ message: 'Agent created successfully', id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getAgents = async (req, res) => {
  try {
    const [agents] = await pool.query(
      'SELECT id, name, email, phone, avatar, is_active, last_login, created_at FROM agents ORDER BY created_at DESC'
    );
    res.json(agents);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getAgentById = async (req, res) => {
  try {
    const [agents] = await pool.query(
      'SELECT id, name, email, phone, avatar, is_active, last_login, created_at FROM agents WHERE id = ?',
      [req.params.id]
    );
    if (agents.length === 0) {
      return res.status(404).json({ error: 'Agent not found' });
    }
    const [leads] = await pool.query(
      'SELECT * FROM leads WHERE assigned_to = ? AND assigned_type = "agent" ORDER BY created_at DESC',
      [req.params.id]
    );
    res.json({ ...agents[0], leads });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateAgent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, is_active, password } = req.body;
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      await pool.query('UPDATE agents SET name = ?, email = ?, phone = ?, is_active = ?, password = ? WHERE id = ?',
        [name, email, phone, is_active, hashedPassword, id]);
    } else {
      await pool.query('UPDATE agents SET name = ?, email = ?, phone = ?, is_active = ? WHERE id = ?',
        [name, email, phone, is_active, id]);
    }
    await logActivity(req.user.id, 'admin', 'agent_updated', `Agent #${id} updated`, req.ip);
    res.json({ message: 'Agent updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteAgent = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('UPDATE leads SET assigned_to = NULL, assigned_type = NULL WHERE assigned_to = ? AND assigned_type = "agent"', [id]);
    await pool.query('DELETE FROM agents WHERE id = ?', [id]);
    await logActivity(req.user.id, 'admin', 'agent_deleted', `Agent #${id} deleted`, req.ip);
    res.json({ message: 'Agent deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getAgentLeads = async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = 'SELECT * FROM leads WHERE assigned_to = ? AND assigned_type = "agent"';
    const params = [req.user.id];
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    if (search) {
      query += ' AND (full_name LIKE ? OR email LIKE ? OR phone LIKE ?)';
      const s = `%${search}%`;
      params.push(s, s, s);
    }
    query += ' ORDER BY created_at DESC';
    const [leads] = await pool.query(query, params);
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
