import { useEffect, useState } from 'react';
import { agentsAPI } from '../../services/api';
import { FiSearch, FiSave } from 'react-icons/fi';
import toast from 'react-hot-toast';

const AgentLeads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [editingStatus, setEditingStatus] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [note, setNote] = useState({});

  const fetchLeads = () => {
    agentsAPI.getMyLeads({ search, status: statusFilter })
      .then(r => { setLeads(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchLeads(); }, [search, statusFilter]);

  const handleStatusUpdate = async (leadId) => {
    try {
      const { leadsAPI } = await import('../../services/api');
      await leadsAPI.update(leadId, { status: newStatus });
      toast.success('Status updated');
      setEditingStatus(null);
      fetchLeads();
    } catch { toast.error('Failed'); }
  };

  const handleAddNote = async (leadId) => {
    if (!note[leadId]?.trim()) return;
    try {
      const { leadsAPI } = await import('../../services/api');
      await leadsAPI.addNote(leadId, { note: note[leadId] });
      toast.success('Note added');
      setNote(prev => ({ ...prev, [leadId]: '' }));
    } catch { toast.error('Failed'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Leads ({leads.length})</h1>

      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input-field w-auto">
          <option value="">All Status</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="interested">Interested</option>
          <option value="follow_up">Follow Up</option>
          <option value="enrolled">Enrolled</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600 mx-auto"></div></div>
      ) : (
        <div className="space-y-4">
          {leads.map(lead => (
            <div key={lead.id} className="bg-white rounded-xl shadow-sm p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1 min-w-[200px]">
                  <h3 className="font-bold text-gray-800">{lead.full_name}</h3>
                  <div className="text-sm text-gray-500 space-y-1 mt-1">
                    <p>Email: {lead.email}</p>
                    <p>Phone: {lead.phone}</p>
                    {lead.whatsapp && <p>WhatsApp: {lead.whatsapp}</p>}
                    {lead.city && <p>City: {lead.city}</p>}
                    {lead.message && <p className="text-gray-600 mt-2 italic">"{lead.message}"</p>}
                  </div>
                </div>
                <div className="space-y-2 min-w-[180px]">
                  {editingStatus === lead.id ? (
                    <div className="flex gap-2">
                      <select value={newStatus} onChange={e => setNewStatus(e.target.value)} className="input-field text-sm py-1">
                        {['new','contacted','interested','follow_up','enrolled'].map(s => (
                          <option key={s} value={s}>{s.replace('_', ' ')}</option>
                        ))}
                      </select>
                      <button onClick={() => handleStatusUpdate(lead.id)} className="p-1 bg-primary-600 text-white rounded"><FiSave /></button>
                    </div>
                  ) : (
                    <button onClick={() => { setEditingStatus(lead.id); setNewStatus(lead.status); }} className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${
                      lead.status === 'new' ? 'bg-blue-100 text-blue-700' :
                      lead.status === 'interested' ? 'bg-green-100 text-green-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>{lead.status.replace('_', ' ')}</button>
                  )}
                  <div className="flex gap-2">
                    <input type="text" placeholder="Add a note..." value={note[lead.id] || ''} onChange={e => setNote(prev => ({...prev, [lead.id]: e.target.value}))} className="input-field text-sm py-1 flex-1" />
                    <button onClick={() => handleAddNote(lead.id)} className="btn-primary text-xs py-1 px-2">Note</button>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-2">Applied: {new Date(lead.created_at).toLocaleDateString()}</p>
            </div>
          ))}
          {leads.length === 0 && <p className="text-center text-gray-500 py-8">No leads assigned to you yet.</p>}
        </div>
      )}
    </div>
  );
};

export default AgentLeads;
