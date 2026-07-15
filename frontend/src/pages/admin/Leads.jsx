import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { leadsAPI, agentsAPI } from '../../services/api';
import { FiSearch, FiEdit2, FiTrash2, FiEye, FiDownload } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [agents, setAgents] = useState([]);
  const [assignModal, setAssignModal] = useState(null);

  const fetchLeads = async (page = 1) => {
    setLoading(true);
    try {
      const res = await leadsAPI.getAll({ page, limit: 20, search, status });
      setLeads(res.data.leads);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error('Failed to load leads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLeads(); }, [search, status]);
  useEffect(() => { agentsAPI.getAll().then(r => setAgents(r.data)).catch(() => {}); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this lead?')) return;
    try {
      await leadsAPI.delete(id);
      toast.success('Lead deleted');
      fetchLeads(pagination.page);
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const handleAssign = async (leadId, agentId) => {
    try {
      await leadsAPI.assign(leadId, { assigned_to: agentId, assigned_type: 'agent' });
      toast.success('Lead assigned');
      setAssignModal(null);
      fetchLeads(pagination.page);
    } catch (err) {
      toast.error('Failed to assign');
    }
  };

  const handleExport = async (format) => {
    try {
      const res = await leadsAPI.export({ format, search, status });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `leads.${format}`;
      a.click();
    } catch (err) {
      toast.error('Export failed');
    }
  };

  const statusColors = {
    new: 'bg-blue-100 text-blue-700',
    contacted: 'bg-purple-100 text-purple-700',
    interested: 'bg-yellow-100 text-yellow-700',
    follow_up: 'bg-cyan-100 text-cyan-700',
    enrolled: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700',
    closed: 'bg-gray-100 text-gray-700',
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Leads ({pagination.total})</h1>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => handleExport('csv')} className="btn-outline text-sm py-2 px-3 flex items-center gap-1"><FiDownload /> CSV</button>
          <button onClick={() => handleExport('json')} className="btn-outline text-sm py-2 px-3 flex items-center gap-1"><FiDownload /> JSON</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input type="text" placeholder="Search leads..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" />
        </div>
        <select value={status} onChange={e => setStatus(e.target.value)} className="input-field w-auto">
          <option value="">All Status</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="interested">Interested</option>
          <option value="follow_up">Follow Up</option>
          <option value="enrolled">Enrolled</option>
          <option value="rejected">Rejected</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600 mx-auto"></div></div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Phone</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">City</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Date</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map(lead => (
                  <tr key={lead.id} className="border-t hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{lead.full_name}</td>
                    <td className="py-3 px-4 text-gray-500">{lead.email}</td>
                    <td className="py-3 px-4 text-gray-500">{lead.phone}</td>
                    <td className="py-3 px-4 text-gray-500">{lead.city || '-'}</td>
                    <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[lead.status] || 'bg-gray-100'}`}>{lead.status.replace('_', ' ')}</span></td>
                    <td className="py-3 px-4 text-gray-500">{new Date(lead.created_at).toLocaleDateString()}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link to={`/admin/leads/${lead.id}`} className="p-1.5 text-gray-500 hover:text-primary-600"><FiEye /></Link>
                        <button onClick={() => setAssignModal(lead.id)} className="p-1.5 text-gray-500 hover:text-yellow-600"><FiEdit2 /></button>
                        <button onClick={() => handleDelete(lead.id)} className="p-1.5 text-gray-500 hover:text-red-600"><FiTrash2 /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {leads.length === 0 && (
                  <tr><td colSpan="7" className="py-8 text-center text-gray-500">No leads found</td></tr>
                )}
              </tbody>
            </table>
          </div>

          {pagination.totalPages > 1 && (
            <div className="flex justify-center gap-2 p-4 border-t">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => fetchLeads(p)} className={`px-3 py-1 rounded text-sm ${p === pagination.page ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{p}</button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Assign Modal */}
      {assignModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">Assign Lead to Agent</h3>
            <select onChange={e => { if (e.target.value) handleAssign(assignModal, e.target.value); }} className="input-field mb-4">
              <option value="">Select an agent</option>
              {agents.map(a => <option key={a.id} value={a.id}>{a.name} ({a.email})</option>)}
            </select>
            <button onClick={() => setAssignModal(null)} className="text-gray-500 text-sm">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leads;
