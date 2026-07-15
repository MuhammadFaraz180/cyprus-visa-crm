import { useEffect, useState } from 'react';
import { universitiesAPI } from '../../services/api';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Universities = () => {
  const [unis, setUnis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editUni, setEditUni] = useState(null);
  const [form, setForm] = useState({ name: '', slug: '', description: '', city: '', programs: '', tuition_fees: '', scholarships: '', eligibility: '', ranking: '', established_year: '', is_featured: 0 });

  const fetchUnis = () => {
    universitiesAPI.getForAdmin({ limit: 50 }).then(r => { setUnis(r.data.universities); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { fetchUnis(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editUni) { await universitiesAPI.update(editUni.id, form); toast.success('Updated'); }
      else { await universitiesAPI.create(form); toast.success('Created'); }
      setShowModal(false); setEditUni(null);
      setForm({ name: '', slug: '', description: '', city: '', programs: '', tuition_fees: '', scholarships: '', eligibility: '', ranking: '', established_year: '', is_featured: 0 });
      fetchUnis();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    try { await universitiesAPI.delete(id); toast.success('Deleted'); fetchUnis(); } catch { toast.error('Failed'); }
  };

  const openEdit = (u) => { setEditUni(u); setForm(u); setShowModal(true); };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Universities ({unis.length})</h1>
        <button onClick={() => { setShowModal(true); setEditUni(null); setForm({ name: '', slug: '', description: '', city: '', programs: '', tuition_fees: '', scholarships: '', eligibility: '', ranking: '', established_year: '', is_featured: 0 }); }} className="btn-primary text-sm py-2 flex items-center gap-2"><FiPlus /> Add University</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Name</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">City</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Featured</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {unis.map(u => (
              <tr key={u.id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-4 font-medium">{u.name}</td>
                <td className="py-3 px-4 text-gray-500">{u.city || '-'}</td>
                <td className="py-3 px-4">{u.is_featured ? '⭐' : '-'}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => openEdit(u)} className="p-1.5 text-gray-500 hover:text-primary-600"><FiEdit2 /></button>
                    <button onClick={() => handleDelete(u.id)} className="p-1.5 text-gray-500 hover:text-red-600"><FiTrash2 /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full my-8">
            <h3 className="text-lg font-bold mb-4">{editUni ? 'Edit University' : 'Add University'}</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input type="text" placeholder="Name *" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" />
              <div className="grid sm:grid-cols-2 gap-3">
                <input type="text" placeholder="City" value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="input-field" />
                <input type="text" placeholder="Established Year" value={form.established_year} onChange={e => setForm({...form, established_year: e.target.value})} className="input-field" />
              </div>
              <textarea placeholder="Description" rows="3" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="input-field"></textarea>
              <input type="text" placeholder="Programs" value={form.programs} onChange={e => setForm({...form, programs: e.target.value})} className="input-field" />
              <div className="grid sm:grid-cols-2 gap-3">
                <input type="text" placeholder="Tuition Fees" value={form.tuition_fees} onChange={e => setForm({...form, tuition_fees: e.target.value})} className="input-field" />
                <input type="text" placeholder="Ranking" value={form.ranking} onChange={e => setForm({...form, ranking: e.target.value})} className="input-field" />
              </div>
              <input type="text" placeholder="Eligibility" value={form.eligibility} onChange={e => setForm({...form, eligibility: e.target.value})} className="input-field" />
              <input type="text" placeholder="Scholarships" value={form.scholarships} onChange={e => setForm({...form, scholarships: e.target.value})} className="input-field" />
              <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_featured} onChange={e => setForm({...form, is_featured: e.target.checked ? 1 : 0})} /> Featured</label>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1 py-2">{editUni ? 'Update' : 'Create'}</button>
                <button type="button" onClick={() => { setShowModal(false); setEditUni(null); }} className="btn-outline flex-1 py-2">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Universities;
