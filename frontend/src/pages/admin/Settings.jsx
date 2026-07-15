import { useEffect, useState } from 'react';
import { settingsAPI } from '../../services/api';
import { FiSave } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Settings = () => {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsAPI.get().then(r => { setSettings(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await settingsAPI.update(settings);
      toast.success('Settings saved!');
    } catch (err) {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div></div>;

  const sections = [
    { title: 'Company Information', keys: [
      { key: 'company_name', label: 'Company Name', type: 'text' },
      { key: 'company_phone', label: 'Phone', type: 'text' },
      { key: 'company_whatsapp', label: 'WhatsApp', type: 'text' },
      { key: 'company_email', label: 'Email', type: 'email' },
      { key: 'company_address', label: 'Address', type: 'text' },
      { key: 'company_website', label: 'Website', type: 'text' },
      { key: 'company_logo', label: 'Logo URL', type: 'text' },
    ]},
    { title: 'Hero Section', keys: [
      { key: 'hero_title', label: 'Hero Title', type: 'textarea' },
      { key: 'hero_subtitle', label: 'Hero Subtitle', type: 'textarea' },
      { key: 'hero_image', label: 'Hero Image URL', type: 'text' },
    ]},
    { title: 'Theme Colors', keys: [
      { key: 'theme_primary_color', label: 'Primary Color', type: 'color' },
      { key: 'theme_secondary_color', label: 'Secondary Color', type: 'color' },
    ]},
    { title: 'About', keys: [
      { key: 'about_title', label: 'About Title', type: 'text' },
      { key: 'about_content', label: 'About Content', type: 'textarea' },
    ]},
    { title: 'SEO', keys: [
      { key: 'meta_title', label: 'Meta Title', type: 'text' },
      { key: 'meta_description', label: 'Meta Description', type: 'textarea' },
    ]},
    { title: 'Social Media', keys: [
      { key: 'facebook_url', label: 'Facebook URL', type: 'text' },
      { key: 'instagram_url', label: 'Instagram URL', type: 'text' },
      { key: 'linkedin_url', label: 'LinkedIn URL', type: 'text' },
      { key: 'youtube_url', label: 'YouTube URL', type: 'text' },
    ]},
    { title: 'Footer', keys: [
      { key: 'footer_text', label: 'Footer Text', type: 'text' },
    ]},
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Website Settings</h1>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
        {sections.map((section, si) => (
          <div key={si} className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">{section.title}</h2>
            <div className="space-y-4">
              {section.keys.map(({ key, label, type }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  {type === 'textarea' ? (
                    <textarea rows="3" value={settings[key] || ''} onChange={e => handleChange(key, e.target.value)} className="input-field" />
                  ) : type === 'color' ? (
                    <div className="flex items-center gap-3">
                      <input type="color" value={settings[key] || '#1e40af'} onChange={e => handleChange(key, e.target.value)} className="w-12 h-10 rounded border" />
                      <input type="text" value={settings[key] || ''} onChange={e => handleChange(key, e.target.value)} className="input-field flex-1" />
                    </div>
                  ) : (
                    <input type={type} value={settings[key] || ''} onChange={e => handleChange(key, e.target.value)} className="input-field" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
        <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
          <FiSave /> {saving ? 'Saving...' : 'Save All Settings'}
        </button>
      </form>
    </div>
  );
};

export default Settings;
