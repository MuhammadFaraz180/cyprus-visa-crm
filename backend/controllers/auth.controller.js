const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const { logActivity } = require('../utilities/activityLogger');

const generateToken = (user, role) => {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const [admins] = await pool.query('SELECT * FROM admins WHERE email = ?', [email]);
    if (admins.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const admin = admins[0];
    if (!admin.is_active) {
      return res.status(401).json({ error: 'Account is deactivated' });
    }
    const validPassword = await bcrypt.compare(password, admin.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    await pool.query('UPDATE admins SET last_login = NOW() WHERE id = ?', [admin.id]);
    const token = generateToken(admin, admin.role);
    await logActivity(admin.id, 'admin', 'login', 'Admin logged in', req.ip);
    res.json({
      token,
      user: { id: admin.id, name: admin.name, email: admin.email, role: admin.role, avatar: admin.avatar }
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.loginAgent = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const [agents] = await pool.query('SELECT * FROM agents WHERE email = ?', [email]);
    if (agents.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const agent = agents[0];
    if (!agent.is_active) {
      return res.status(401).json({ error: 'Account is deactivated' });
    }
    const validPassword = await bcrypt.compare(password, agent.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    await pool.query('UPDATE agents SET last_login = NOW() WHERE id = ?', [agent.id]);
    const token = generateToken(agent, 'agent');
    await logActivity(agent.id, 'agent', 'login', 'Agent logged in', req.ip);
    res.json({
      token,
      user: { id: agent.id, name: agent.name, email: agent.email, role: 'agent', avatar: agent.avatar }
    });
  } catch (error) {
    console.error('Agent login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getProfile = async (req, res) => {
  try {
    let table = req.user.role === 'agent' ? 'agents' : 'admins';
    const [users] = await pool.query(`SELECT id, name, email, role, avatar, last_login, created_at FROM ${table} WHERE id = ?`, [req.user.id]);
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(users[0]);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, email, currentPassword, newPassword } = req.body;
    let table = req.user.role === 'agent' ? 'agents' : 'admins';
    const [users] = await pool.query(`SELECT * FROM ${table} WHERE id = ?`, [req.user.id]);
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({ error: 'Current password is required' });
      }
      const validPassword = await bcrypt.compare(currentPassword, users[0].password);
      if (!validPassword) {
        return res.status(400).json({ error: 'Current password is incorrect' });
      }
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      await pool.query(`UPDATE ${table} SET name = ?, email = ?, password = ? WHERE id = ?`, [name, email, hashedPassword, req.user.id]);
    } else {
      await pool.query(`UPDATE ${table} SET name = ?, email = ? WHERE id = ?`, [name, email, req.user.id]);
    }
    await logActivity(req.user.id, req.user.role, 'profile_update', 'Profile updated', req.ip);
    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.logout = async (req, res) => {
  try {
    await logActivity(req.user.id, req.user.role, 'logout', 'User logged out', req.ip);
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
