const pool = require('../config/database');
const { logActivity } = require('../utilities/activityLogger');

exports.getDashboardStats = async (req, res) => {
  try {
    const [totalLeads] = await pool.query('SELECT COUNT(*) as count FROM leads');
    const [todayLeads] = await pool.query('SELECT COUNT(*) as count FROM leads WHERE DATE(created_at) = CURDATE()');
    const [weekLeads] = await pool.query('SELECT COUNT(*) as count FROM leads WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)');
    const [monthLeads] = await pool.query('SELECT COUNT(*) as count FROM leads WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)');
    const [statusCounts] = await pool.query('SELECT status, COUNT(*) as count FROM leads GROUP BY status');
    const [recentLeads] = await pool.query('SELECT * FROM leads ORDER BY created_at DESC LIMIT 10');
    const [recentActivities] = await pool.query('SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 20');
    const [totalAgents] = await pool.query('SELECT COUNT(*) as count FROM agents');
    const [activeAgents] = await pool.query('SELECT COUNT(*) as count FROM agents WHERE is_active = 1');
    const [totalBlogs] = await pool.query('SELECT COUNT(*) as count FROM blogs');
    const [totalUniversities] = await pool.query('SELECT COUNT(*) as count FROM universities');

    const monthlyData = [];
    for (let i = 11; i >= 0; i--) {
      const [rows] = await pool.query(
        `SELECT COUNT(*) as count FROM leads WHERE MONTH(created_at) = MONTH(DATE_SUB(NOW(), INTERVAL ? MONTH)) AND YEAR(created_at) = YEAR(DATE_SUB(NOW(), INTERVAL ? MONTH))`,
        [i, i]
      );
      monthlyData.push({
        month: new Date(new Date().setMonth(new Date().getMonth() - i)).toLocaleString('default', { month: 'short' }),
        count: rows[0].count
      });
    }

    const statusMap = {};
    statusCounts.forEach(s => { statusMap[s.status] = s.count; });

    res.json({
      totalLeads: totalLeads[0].count,
      todayLeads: todayLeads[0].count,
      weekLeads: weekLeads[0].count,
      monthLeads: monthLeads[0].count,
      newLeads: statusMap.new || 0,
      contactedLeads: statusMap.contacted || 0,
      interestedLeads: statusMap.interested || 0,
      followUpLeads: statusMap.follow_up || 0,
      enrolledLeads: statusMap.enrolled || 0,
      rejectedLeads: statusMap.rejected || 0,
      closedLeads: statusMap.closed || 0,
      totalAgents: totalAgents[0].count,
      activeAgents: activeAgents[0].count,
      totalBlogs: totalBlogs[0].count,
      totalUniversities: totalUniversities[0].count,
      monthlyData,
      recentLeads,
      recentActivities
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
