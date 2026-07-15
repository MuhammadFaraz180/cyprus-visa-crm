import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { blogsAPI } from '../../services/api';
import { FiSave, FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';

const BlogEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';
  const [form, setForm] = useState({ title: '', slug: '', content: '', excerpt: '', seo_title: '', meta_description: '', status: 'draft', featured_image: '' });
  const [loading, setLoading] = useState(!isNew);

  useEffect(() => {
    if (!isNew) {
      blogsAPI.getById(id).then(r => setForm(r.data)).catch(() => toast.error('Blog not found')).finally(() => setLoading(false));
    }
  }, [id, isNew]);

  const generateSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isNew) {
        await blogsAPI.create(form);
        toast.success('Blog created');
      } else {
        await blogsAPI.update(id, form);
        toast.success('Blog updated');
      }
      navigate('/admin/blogs');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed');
    }
  };

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div></div>;

  return (
    <div>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4"><FiArrowLeft /> Back</button>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{isNew ? 'Create Blog' : 'Edit Blog'}</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 max-w-3xl space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input type="text" required value={form.title} onChange={e => { const t = e.target.value; setForm({...form, title: t, slug: generateSlug(t)}); }} className="input-field" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
          <input type="text" value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} className="input-field" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
          <textarea required rows="15" value={form.content} onChange={e => setForm({...form, content: e.target.value})} className="input-field font-mono text-sm" placeholder="HTML content supported..."></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt</label>
          <textarea rows="3" value={form.excerpt} onChange={e => setForm({...form, excerpt: e.target.value})} className="input-field"></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Featured Image URL</label>
          <input type="text" value={form.featured_image} onChange={e => setForm({...form, featured_image: e.target.value})} className="input-field" placeholder="https://..." />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">SEO Title</label>
            <input type="text" value={form.seo_title} onChange={e => setForm({...form, seo_title: e.target.value})} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className="input-field">
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
          <textarea rows="2" value={form.meta_description} onChange={e => setForm({...form, meta_description: e.target.value})} className="input-field"></textarea>
        </div>
        <button type="submit" className="btn-primary flex items-center gap-2"><FiSave /> {isNew ? 'Create Blog' : 'Save Changes'}</button>
      </form>
    </div>
  );
};

export default BlogEdit;
