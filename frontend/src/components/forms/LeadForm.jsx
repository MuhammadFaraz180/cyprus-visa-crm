import { useState } from 'react';
import { FiSend, FiCheck } from 'react-icons/fi';
import { leadsAPI } from '../../services/api';
import toast from 'react-hot-toast';

const LeadForm = ({ compact = false }) => {
  const [formData, setFormData] = useState({
    full_name: '', phone: '', whatsapp: '', email: '', city: '',
    highest_qualification: '', passing_year: '', percentage_cgpa: '',
    preferred_intake: '2025', ielts_status: '', passport_available: 'No',
    work_experience: '', message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.full_name.trim()) errs.full_name = 'Name is required';
    if (!formData.phone.trim()) errs.phone = 'Phone is required';
    else if (!/^\+?[\d\s-]{8,15}$/.test(formData.phone)) errs.phone = 'Invalid phone number';
    if (!formData.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = 'Invalid email';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await leadsAPI.create(formData);
      setSubmitted(true);
      toast.success('Application submitted successfully!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiCheck className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Thank You!</h3>
        <p className="text-gray-600">Your application has been submitted. Our team will contact you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${compact ? '' : 'bg-white p-8 rounded-xl shadow-lg'}`}>
      {!compact && <h2 className="text-2xl font-bold text-gray-800 mb-6">Apply Now - Study in Cyprus</h2>}
      <div className={`grid gap-4 ${compact ? 'grid-cols-1 sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <input type="text" name="full_name" value={formData.full_name} onChange={handleChange} className="input-field" placeholder="Enter your full name" />
          {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input-field" placeholder="+1234567890" />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
          <input type="tel" name="whatsapp" value={formData.whatsapp} onChange={handleChange} className="input-field" placeholder="+1234567890" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" placeholder="your@email.com" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
        {!compact && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input type="text" name="city" value={formData.city} onChange={handleChange} className="input-field" placeholder="Your city" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Highest Qualification</label>
              <select name="highest_qualification" value={formData.highest_qualification} onChange={handleChange} className="input-field">
                <option value="">Select</option>
                <option value="High School">High School</option>
                <option value="Bachelor's Degree">Bachelor's Degree</option>
                <option value="Master's Degree">Master's Degree</option>
                <option value="PhD">PhD</option>
                <option value="Diploma">Diploma</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Passing Year</label>
              <input type="text" name="passing_year" value={formData.passing_year} onChange={handleChange} className="input-field" placeholder="e.g. 2023" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Percentage / CGPA</label>
              <input type="text" name="percentage_cgpa" value={formData.percentage_cgpa} onChange={handleChange} className="input-field" placeholder="e.g. 80% or 3.5 CGPA" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Intake</label>
              <select name="preferred_intake" value={formData.preferred_intake} onChange={handleChange} className="input-field">
                <option value="2025">2025</option>
                <option value="2026">2026</option>
                <option value="Spring 2025">Spring 2025</option>
                <option value="Fall 2025">Fall 2025</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">IELTS Status</label>
              <select name="ielts_status" value={formData.ielts_status} onChange={handleChange} className="input-field">
                <option value="">Select</option>
                <option value="Not Taken">Not Taken</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Scored 5.5">Scored 5.5</option>
                <option value="Scored 6.0">Scored 6.0</option>
                <option value="Scored 6.5+">Scored 6.5+</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Passport Available</label>
              <select name="passport_available" value={formData.passport_available} onChange={handleChange} className="input-field">
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Work Experience</label>
              <input type="text" name="work_experience" value={formData.work_experience} onChange={handleChange} className="input-field" placeholder="Any relevant work experience" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} rows="3" className="input-field" placeholder="Any additional information"></textarea>
            </div>
          </>
        )}
      </div>
      <button type="submit" disabled={loading} className="btn-primary flex items-center justify-center gap-2 w-full">
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
            Submitting...
          </>
        ) : (
          <>
            <FiSend className="h-4 w-4" />
            Submit Application
          </>
        )}
      </button>
    </form>
  );
};

export default LeadForm;
