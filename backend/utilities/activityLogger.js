const pool = require('../config/database');

const logActivity = async (userId, userType, action, description, ipAddress = null) => {
  try {
    await pool.query(
      'INSERT INTO activity_logs (user_id, user_type, action, description, ip_address) VALUES (?, ?, ?, ?, ?)',
      [userId, userType, action, description, ipAddress]
    );
  } catch (error) {
    console.error('Failed to log activity:', error);
  }
};

module.exports = { logActivity };
