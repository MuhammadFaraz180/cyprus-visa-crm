import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { leadsAPI } from '../../services/api';
import { FiArrowLeft, FiSave } from 'react-icons/fi';
import toast from 'react-hot-toast';

const LeadDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    leadsAPI.getById(id)
      .then(r => { setLead(r.data); setStatus(r.data.status); })
      .catch(() => toast.error('Lead not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleStatusUpdate = async () => {
    try {
      await leadsAPI.update(id, { status });
      toast.success('Status updated');
      setLead(prev => ({ ...prev, status }));
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const handleAddNote = async () => {
    if (!note.trim()) return;
    try {
      await leadsAPI.addNote(id, { note });
      toast.success('Note added');
      setNote('');
      const res = await leadsAPI.getById(id);
      setLead(res.data);
    } catch (err) {
      toast.error('Failed to add note');
    }
  };

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div></div>;
  if (!lead) return <p className="text-gray-600">Lead not found</p>;

  const statusColors = {
    new: 'bg-blue-100 text-blue-700', contacted: 'bg-purple-100 text-purple-700',
    interested: 'bg-yellow-100 text-yellow-700', follow_up: 'bg-cyan-100 text-cyan-700',
    enrolled: 'bg-green-100 text-green-700', rejected: 'bg-red-100 text-red-700',
    closed: 'bg-gray-100 text-gray-700',
  };

  return (
    <div>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4"><FiArrowLeft /> Back</button>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Lead: {lead.full_name}</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Info */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold mb-4">Lead Information</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            {[
              ['Full Name', lead.full_name],
              ['Phone', lead.phone],
              ['WhatsApp', lead.whatsapp || '-'],
              ['Email', lead.email],
              ['City', lead.city || '-'],
              ['Qualification', lead.highest_qualification || '-'],
              ['Passing Year', lead.passing_year || '-'],
              ['Percentage/CGPA', lead.percentage_cgpa || '-'],
              ['Intake', lead.preferred_intake || '-'],
              ['IELTS', lead.ielts_status || '-'],
              ['Passport', lead.passport_available],
              ['Work Experience', lead.work_experience || '-'],
              ['Destination', lead.study_destination],
              ['Created', new Date(lead.created_at).toLocaleString()],
            ].map(([label, value]) => (
              <div key={label}><p className="text-gray-500">{label}</p><p className="font-medium">{value}</p></div>
            ))}
          </div>
          {lead.message && <div className="mt-4"><p className="text-gray-500">Message</p><p className="font-medium">{lead.message}</p></div>}
        </div>

        {/* Status & Notes */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold mb-3">Update Status</h3>
            <select value={status} onChange={e => setStatus(e.target.value)} className="input-field mb-3">
              {['new','contacted','interested','follow_up','enrolled','rejected','closed'].map(s => (
                <option key={s} value={s}>{s.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
              ))}
            </select>
            <button onClick={handleStatusUpdate} className="btn-primary w-full text-sm py-2 flex items-center justify-center gap-2"><FiSave /> Update Status</button>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold mb-3">Add Note</h3>
            <textarea value={note} onChange={e => setNote(e.target.value)} rows="3" className="input-field mb-3" placeholder="Write a note..."></textarea>
            <button onClick={handleAddNote} className="btn-primary w-full text-sm py-2">Add Note</button>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold mb-3">Notes</h3>
            {lead.notes?.length > 0 ? (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {lead.notes.map(n => (
                  <div key={n.id} className="bg-gray-50 p-3 rounded-lg text-sm">
                    <p className="text-gray-700">{n.note}</p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(n.created_at).toLocaleString()} · {n.user_type}</p>
                  </div>
                ))}
              </div>
            ) : <p className="text-gray-500 text-sm">No notes yet</p>}
          </div>

          {/* Follow-ups */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold mb-3">Follow-ups</h3>
            {lead.followUps?.length > 0 ? (
              <div className="space-y-2">
                {lead.followUps.map(f => (
                  <div key={f.id} className="bg-gray-50 p-3 rounded-lg text-sm">
                    <p className="font-medium">{f.reminder_date} {f.reminder_time}</p>
                    {f.call_notes && <p className="text-gray-600">{f.call_notes}</p>}
                    <span className={`text-xs px-2 py-0.5 rounded-full ${f.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{f.status}</span>
                  </div>
                ))}
              </div>
            ) : <p className="text-gray-500 text-sm">No follow-ups</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadDetail;
