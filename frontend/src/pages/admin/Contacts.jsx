import { useEffect, useState } from 'react';
import { contactsAPI } from '../../services/api';
import { FiMail, FiTrash2, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchContacts = () => {
    contactsAPI.getAll().then(r => { setContacts(r.data); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { fetchContacts(); }, []);

  const handleMarkRead = async (id) => {
    try { await contactsAPI.markRead(id); fetchContacts(); } catch {}
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    try { await contactsAPI.delete(id); toast.success('Deleted'); fetchContacts(); } catch { toast.error('Failed'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Contact Submissions ({contacts.length})</h1>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Name</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Email</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Phone</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Subject</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Message</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Date</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map(c => (
              <tr key={c.id} className={`border-t hover:bg-gray-50 ${!c.is_read ? 'bg-blue-50/50' : ''}`}>
                <td className="py-3 px-4 font-medium">{c.name}</td>
                <td className="py-3 px-4 text-gray-500">{c.email}</td>
                <td className="py-3 px-4 text-gray-500">{c.phone || '-'}</td>
                <td className="py-3 px-4 text-gray-500">{c.subject || '-'}</td>
                <td className="py-3 px-4 text-gray-500 max-w-[200px] truncate">{c.message}</td>
                <td className="py-3 px-4 text-gray-500">{new Date(c.created_at).toLocaleDateString()}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end gap-2">
                    {!c.is_read && <button onClick={() => handleMarkRead(c.id)} className="p-1.5 text-gray-500 hover:text-green-600" title="Mark as read"><FiCheck /></button>}
                    <button onClick={() => handleDelete(c.id)} className="p-1.5 text-gray-500 hover:text-red-600"><FiTrash2 /></button>
                  </div>
                </td>
              </tr>
            ))}
            {contacts.length === 0 && <tr><td colSpan="7" className="py-8 text-center text-gray-500">No submissions</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Contacts;
