import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, ArrowLeft, Send } from 'lucide-react';
import { fetchCourses, submitRegistration } from '../services/api';

export default function Register() {
  const [searchParams] = useSearchParams();
  const preselectedSlug = searchParams.get('course') || '';

  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course_id: '',
    education: '',
    preferred_schedule: 'Weekday Evenings',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    fetchCourses().then((data) => {
      setCourses(data);
      if (preselectedSlug) {
        const found = data.find((c) => c.slug === preselectedSlug);
        if (found) {
          setFormData((prev) => ({ ...prev, course_id: found.id }));
        }
      }
    });
  }, [preselectedSlug]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required for admissions contact';
    if (!formData.message.trim()) newErrors.message = 'Please provide a brief note on your learning goals';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await submitRegistration(formData);
      if (res.success) {
        setSubmitted(true);
      } else {
        setApiError(res.error?.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setApiError('Unable to connect to the registration server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-slate-50 min-h-screen py-24 px-4 flex items-center justify-center">
        <div className="bg-white max-w-lg w-full p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Registration Submitted!
          </h2>

          <p className="text-sm text-slate-600 leading-relaxed">
            Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. Your application for Actinura Tech Academy has been successfully logged.
          </p>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-500 text-left space-y-1">
            <div><span className="font-semibold text-slate-700">Email:</span> {formData.email}</div>
            <div><span className="font-semibold text-slate-700">Contact:</span> {formData.phone}</div>
            <div><span className="font-semibold text-slate-700">Status:</span> Under Review (Admissions Desk)</div>
          </div>

          <div className="pt-2">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-all shadow-md"
            >
              Browse More Courses
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        <Link to="/courses" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-800 mb-8 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to catalogue
        </Link>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          
          {/* Header */}
          <div className="bg-slate-950 p-8 sm:p-10 text-white">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Admissions Portal</span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">Course Registration</h1>
            <p className="text-sm text-slate-300 mt-2">
              Fill out the details below to reserve your seat or enquire about upcoming batches. Our academic counsellor will reach out within 24 hours.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-6">
            
            {apiError && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{apiError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full p-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'}`}
                />
                {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="rahul@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full p-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'}`}
                />
                {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Phone Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`w-full p-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.phone ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'}`}
                />
                {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Course of Interest
                </label>
                <select
                  value={formData.course_id}
                  onChange={(e) => setFormData({ ...formData, course_id: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">General Registration / Help me choose</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Current Education / Experience (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Final Year B.Tech / Junior Developer"
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Preferred Batch Schedule
                </label>
                <select
                  value={formData.preferred_schedule}
                  onChange={(e) => setFormData({ ...formData, preferred_schedule: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Weekday Evenings">Weekday Evenings (Mon - Thu, 7:00 PM)</option>
                  <option value="Weekend Intensives">Weekend Intensives (Sat - Sun)</option>
                  <option value="Self-Paced with Lab Mentorship">Self-Paced with Lab Mentorship</option>
                </select>
              </div>

            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Learning Goals & Message <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about your learning goals or any questions regarding syllabus, prerequisites, or projects..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`w-full p-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.message ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'}`}
              />
              {errors.message && <p className="text-xs text-rose-600 mt-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {submitting ? 'Submitting Registration...' : 'Submit Course Registration'}
              <Send className="w-4 h-4" />
            </button>

            <p className="text-center text-[11px] text-slate-400">
              By submitting, you agree to our Terms of Service and Privacy Policy. We respect your privacy and never spam.
            </p>

          </form>

        </div>
      </div>
    </div>
  );
}
