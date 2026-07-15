import { useEffect, useState } from 'react';
import { agentsAPI } from '../../services/api';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Agents = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editAgent, setEditAgent] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });

  const fetchAgents = () => {
    agentsAPI.getAll().then(r => { setAgents(r.data); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { fetchAgents(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editAgent) {
        await agentsAPI.update(editAgent.id, form);
        toast.success('Agent updated');
      } else {
        await agentsAPI.create(form);
        toast.success('Agent created');
      }
      setShowModal(false); setEditAgent(null); setForm({ name: '', email: '', password: '', phone: '' });
      fetchAgents();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this agent?')) return;
    try { await agentsAPI.delete(id); toast.success('Deleted'); fetchAgents(); } catch { toast.error('Failed'); }
  };

  const openEdit = (agent) => {
    setEditAgent(agent);
    setForm({ name: agent.name, email: agent.email, phone: agent.phone || '', password: '' });
    setShowModal(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Agents ({agents.length})</h1>
        <button onClick={() => { setShowModal(true); setEditAgent(null); setForm({ name: '', email: '', password: '', phone: '' }); }} className="btn-primary text-sm py-2 flex items-center gap-2"><FiPlus /> Add Agent</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Name</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Email</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Phone</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Last Login</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {agents.map(a => (
              <tr key={a.id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-4 font-medium">{a.name}</td>
                <td className="py-3 px-4 text-gray-500">{a.email}</td>
                <td className="py-3 px-4 text-gray-500">{a.phone || '-'}</td>
                <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${a.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{a.is_active ? 'Active' : 'Inactive'}</span></td>
                <td className="py-3 px-4 text-gray-500">{a.last_login ? new Date(a.last_login).toLocaleDateString() : 'Never'}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => openEdit(a)} className="p-1.5 text-gray-500 hover:text-primary-600"><FiEdit2 /></button>
                    <button onClick={() => handleDelete(a.id)} className="p-1.5 text-gray-500 hover:text-red-600"><FiTrash2 /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">{editAgent ? 'Edit Agent' : 'Add Agent'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" />
              <input type="email" placeholder="Email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-field" />
              <input type="tel" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="input-field" />
              <input type="password" placeholder={editAgent ? 'New password (leave blank to keep)' : 'Password'} required={!editAgent} value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="input-field" />
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1 py-2">{editAgent ? 'Update' : 'Create'}</button>
                <button type="button" onClick={() => { setShowModal(false); setEditAgent(null); }} className="btn-outline flex-1 py-2">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Agents;
