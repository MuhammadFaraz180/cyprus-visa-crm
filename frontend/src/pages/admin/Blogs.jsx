import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogsAPI } from '../../services/api';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = () => {
    blogsAPI.getAll({ limit: 50 }).then(r => { setBlogs(r.data.blogs); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { fetchBlogs(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this blog?')) return;
    try { await blogsAPI.delete(id); toast.success('Deleted'); fetchBlogs(); } catch { toast.error('Failed'); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Blogs</h1>
        <Link to="/admin/blogs/new" className="btn-primary text-sm py-2 flex items-center gap-2"><FiPlus /> New Blog</Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Title</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Slug</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Views</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-600">Date</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map(b => (
              <tr key={b.id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-4 font-medium">{b.title}</td>
                <td className="py-3 px-4 text-gray-500">{b.slug}</td>
                <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${b.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{b.status}</span></td>
                <td className="py-3 px-4 text-gray-500">{b.views}</td>
                <td className="py-3 px-4 text-gray-500">{new Date(b.created_at).toLocaleDateString()}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link to={`/admin/blogs/${b.id}`} className="p-1.5 text-gray-500 hover:text-primary-600"><FiEdit2 /></Link>
                    <button onClick={() => handleDelete(b.id)} className="p-1.5 text-gray-500 hover:text-red-600"><FiTrash2 /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Blogs;
