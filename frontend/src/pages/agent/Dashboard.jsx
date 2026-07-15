import { useEffect, useState } from 'react';
import { agentsAPI } from '../../services/api';
import { FiUsers, FiClock, FiCheckCircle, FiTrendingUp } from 'react-icons/fi';

const AgentDashboard = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    agentsAPI.getMyLeads().then(r => { setLeads(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div></div>;

  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === 'new').length,
    interested: leads.filter(l => l.status === 'interested').length,
    enrolled: leads.filter(l => l.status === 'enrolled').length,
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { title: 'My Leads', value: stats.total, icon: <FiUsers />, color: 'bg-blue-500' },
          { title: 'New', value: stats.new, icon: <FiClock />, color: 'bg-yellow-500' },
          { title: 'Interested', value: stats.interested, icon: <FiTrendingUp />, color: 'bg-green-500' },
          { title: 'Enrolled', value: stats.enrolled, icon: <FiCheckCircle />, color: 'bg-emerald-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
            <div className={`w-12 h-12 ${s.color} rounded-lg flex items-center justify-center text-white text-xl`}>{s.icon}</div>
            <div>
              <p className="text-sm text-gray-500">{s.title}</p>
              <p className="text-2xl font-bold text-gray-800">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Recent Assigned Leads</h2>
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
              {leads.slice(0, 10).map(lead => (
                <tr key={lead.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{lead.full_name}</td>
                  <td className="py-3 px-4 text-gray-500">{lead.email}</td>
                  <td className="py-3 px-4 text-gray-500">{lead.phone}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      lead.status === 'new' ? 'bg-blue-100 text-blue-700' :
                      lead.status === 'interested' ? 'bg-green-100 text-green-700' :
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

export default AgentDashboard;
