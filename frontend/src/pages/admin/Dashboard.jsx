import { useEffect, useState } from 'react';
import { dashboardAPI } from '../../services/api';
import { FiUsers, FiCalendar, FiTrendingUp, FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardAPI.getStats()
      .then(r => setStats(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary-600"></div></div>;
  if (!stats) return <p className="text-gray-600">Failed to load dashboard data</p>;

  const statCards = [
    { title: 'Total Leads', value: stats.totalLeads, icon: <FiUsers />, color: 'bg-blue-500' },
    { title: 'Today\'s Leads', value: stats.todayLeads, icon: <FiCalendar />, color: 'bg-green-500' },
    { title: 'This Week', value: stats.weekLeads, icon: <FiTrendingUp />, color: 'bg-purple-500' },
    { title: 'This Month', value: stats.monthLeads, icon: <FiTrendingUp />, color: 'bg-indigo-500' },
    { title: 'Interested', value: stats.interestedLeads, icon: <FiClock />, color: 'bg-yellow-500' },
    { title: 'Enrolled', value: stats.enrolledLeads, icon: <FiCheckCircle />, color: 'bg-emerald-500' },
    { title: 'Rejected', value: stats.rejectedLeads, icon: <FiXCircle />, color: 'bg-red-500' },
    { title: 'Active Agents', value: stats.activeAgents, icon: <FiUsers />, color: 'bg-pink-500' },
  ];

  const statusData = [
    { label: 'New', value: stats.newLeads, color: '#3b82f6' },
    { label: 'Contacted', value: stats.contactedLeads, color: '#8b5cf6' },
    { label: 'Interested', value: stats.interestedLeads, color: '#f59e0b' },
    { label: 'Follow Up', value: stats.followUpLeads, color: '#06b6d4' },
    { label: 'Enrolled', value: stats.enrolledLeads, color: '#10b981' },
    { label: 'Rejected', value: stats.rejectedLeads, color: '#ef4444' },
    { label: 'Closed', value: stats.closedLeads, color: '#6b7280' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((s, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
            <div className={`w-12 h-12 ${s.color} rounded-lg flex items-center justify-center text-white text-xl`}>{s.icon}</div>
            <div>
              <p className="text-sm text-gray-500">{s.title}</p>
              <p className="text-2xl font-bold text-gray-800">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Status Overview */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Lead Status Overview</h2>
          <div className="space-y-3">
            {statusData.map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 w-24">{s.label}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-4 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${stats.totalLeads > 0 ? (s.value / stats.totalLeads) * 100 : 0}%`, backgroundColor: s.color }}></div>
                </div>
                <span className="text-sm font-semibold text-gray-800 w-8 text-right">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Monthly Leads</h2>
          <div className="flex items-end gap-2 h-48">
            {stats.monthlyData?.map((m, i) => {
              const maxCount = Math.max(...stats.monthlyData.map(d => d.count), 1);
              const height = (m.count / maxCount) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <span className="text-xs font-semibold text-gray-600 mb-1">{m.count}</span>
                  <div className="w-full bg-primary-200 rounded-t" style={{ height: `${Math.max(height, 4)}%` }}>
                    <div className="w-full bg-primary-600 rounded-t" style={{ height: '100%' }}></div>
                  </div>
                  <span className="text-xs text-gray-500 mt-1">{m.month}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Leads */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Recent Leads</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Phone</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentLeads?.slice(0, 10).map(lead => (
                <tr key={lead.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{lead.full_name}</td>
                  <td className="py-3 px-4 text-gray-500">{lead.email}</td>
                  <td className="py-3 px-4 text-gray-500">{lead.phone}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      lead.status === 'new' ? 'bg-blue-100 text-blue-700' :
                      lead.status === 'interested' ? 'bg-green-100 text-green-700' :
                      lead.status === 'enrolled' ? 'bg-emerald-100 text-emerald-700' :
                      lead.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>{lead.status}</span>
                  </td>
                  <td className="py-3 px-4 text-gray-500">{new Date(lead.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
