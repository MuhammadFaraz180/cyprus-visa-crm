import { useEffect, useState } from 'react';
import { testimonialsAPI } from '../../services/api';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Testimonials = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ student_name: '', university: '', testimonial: '', rating: 5, is_featured: 0 });

  const fetchItems = () => {
    testimonialsAPI.getAll().then(r => { setItems(r.data); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { fetchItems(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) { await testimonialsAPI.update(editItem.id, form); toast.success('Updated'); }
      else { await testimonialsAPI.create(form); toast.success('Created'); }
      setShowModal(false); setEditItem(null);
      setForm({ student_name: '', university: '', testimonial: '', rating: 5, is_featured: 0 });
      fetchItems();
    } catch (err) { toast.error('Failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    try { await testimonialsAPI.delete(id); toast.success('Deleted'); fetchItems(); } catch { toast.error('Failed'); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Testimonials ({items.length})</h1>
        <button onClick={() => { setShowModal(true); setEditItem(null); setForm({ student_name: '', university: '', testimonial: '', rating: 5, is_featured: 0 }); }} className="btn-primary text-sm py-2 flex items-center gap-2"><FiPlus /> Add</button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(t => (
          <div key={t.id} className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1">
                {[...Array(t.rating)].map((_, i) => <span key={i} className="text-yellow-500">★</span>)}
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setEditItem(t); setForm(t); setShowModal(true); }} className="p-1 text-gray-500 hover:text-primary-600"><FiEdit2 /></button>
                <button onClick={() => handleDelete(t.id)} className="p-1 text-gray-500 hover:text-red-600"><FiTrash2 /></button>
              </div>
            </div>
            <p className="text-gray-600 text-sm italic mb-3">"{t.testimonial}"</p>
            <p className="font-semibold text-sm">{t.student_name}</p>
            <p className="text-gray-500 text-xs">{t.university}</p>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">{editItem ? 'Edit' : 'Add'} Testimonial</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input type="text" placeholder="Student Name *" required value={form.student_name} onChange={e => setForm({...form, student_name: e.target.value})} className="input-field" />
              <input type="text" placeholder="University" value={form.university} onChange={e => setForm({...form, university: e.target.value})} className="input-field" />
              <textarea placeholder="Testimonial *" required rows="4" value={form.testimonial} onChange={e => setForm({...form, testimonial: e.target.value})} className="input-field"></textarea>
              <select value={form.rating} onChange={e => setForm({...form, rating: parseInt(e.target.value)})} className="input-field">
                {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Stars</option>)}
              </select>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1 py-2">{editItem ? 'Update' : 'Create'}</button>
                <button type="button" onClick={() => { setShowModal(false); setEditItem(null); }} className="btn-outline flex-1 py-2">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Testimonials;
