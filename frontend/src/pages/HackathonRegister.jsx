import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Trophy,
  CheckCircle,
  AlertCircle,
  Users,
  User,
  Building,
  Mail,
  Phone,
  Hash,
  Sparkles,
  ArrowLeft,
  FileCode,
  ShieldCheck,
  Send,
  Copy,
  ExternalLink
} from 'lucide-react';
import { submitHackathonRegistration } from '../services/api';

const TRACK_OPTIONS = [
  'Generative AI & Autonomous Agents',
  'Full-Stack Web & Cloud Infrastructure',
  'Cybersecurity & Zero-Trust Defense',
  'Smart Systems & Edge Computing'
];

const YEAR_OPTIONS = [
  '1st Year Undergraduate',
  '2nd Year Undergraduate',
  '3rd Year Undergraduate',
  'Final Year Undergraduate',
  'Postgraduate (M.Tech / MCA / MS)',
  'Recent Graduate / Working Professional'
];

export default function HackathonRegister() {
  const [searchParams] = useSearchParams();
  const preselectedTrack = searchParams.get('track') || TRACK_OPTIONS[0];

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    reg_no: '',
    college_name: '',
    degree_branch: '',
    year_of_study: YEAR_OPTIONS[2],
    participation_type: 'Individual',
    team_name: '',
    team_size: 2,
    team_members: '',
    hackathon_track: preselectedTrack,
    project_title_idea: '',
    github_profile: '',
    agree_terms: true
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [successData, setSuccessData] = useState(null);
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    if (searchParams.get('track')) {
      setFormData((prev) => ({ ...prev, hackathon_track: searchParams.get('track') }));
    }
  }, [searchParams]);

  const validate = () => {
    const errs = {};
    if (!formData.full_name.trim() || formData.full_name.trim().length < 2) {
      errs.full_name = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }

    const phoneClean = formData.phone.replace(/[\s\-\(\)\+]/g, '');
    if (!formData.phone.trim() || phoneClean.length < 7 || !/^\d+$/.test(phoneClean)) {
      errs.phone = 'Please provide a valid 10-digit phone number.';
    }

    if (!formData.reg_no.trim()) {
      errs.reg_no = 'College Registration / Roll Number is required.';
    }

    if (!formData.college_name.trim()) {
      errs.college_name = 'Please enter your College or Institution name.';
    }

    if (formData.participation_type === 'Team') {
      if (!formData.team_name.trim()) {
        errs.team_name = 'Please specify a Team Name.';
      }
      if (!formData.team_members.trim()) {
        errs.team_members = 'Please list the names and roll numbers of your team members.';
      }
    }

    if (!formData.agree_terms) {
      errs.agree_terms = 'You must accept the hackathon code of conduct to register.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) {
      window.scrollTo({ top: 120, behavior: 'smooth' });
      return;
    }

    setLoading(true);

    try {
      const response = await submitHackathonRegistration(formData);
      setSuccessData(response.registration);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setServerError(err.message || 'Registration failed. Please check your details and try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (successData?.registration_id) {
      navigator.clipboard.writeText(successData.registration_id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2500);
    }
  };

  // SUCCESS CONFIRMATION VIEW
  if (successData) {
    return (
      <div className="bg-slate-950 min-h-screen py-16 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-2xl mx-auto">
          
          <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl p-8 sm:p-10 shadow-2xl text-center space-y-6">
            
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Official Registration Confirmed</span>
              <h1 className="text-3xl font-extrabold text-white mt-1">You're In! Welcome to Actinura Hackathon 2026</h1>
              <p className="text-xs text-slate-400 mt-2">
                Your entry has been safely committed to the database and email notifications have been triggered.
              </p>
            </div>

            {/* Registration ID Badge */}
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Your Official Registration ID</span>
                <span className="text-xl sm:text-2xl font-mono font-black text-cyan-400">
                  {successData.registration_id}
                </span>
              </div>
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-xs font-bold text-white transition-colors flex items-center gap-1.5 shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                {copiedId ? 'Copied!' : 'Copy ID'}
              </button>
            </div>

            {/* Registration Summary Card */}
            <div className="text-left bg-slate-950/80 rounded-2xl p-6 border border-slate-800 text-xs space-y-2.5 text-slate-300">
              <div className="flex justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-500 font-semibold">Participant Name:</span>
                <span className="font-bold text-white">{successData.full_name}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-500 font-semibold">Track / Domain:</span>
                <span className="font-bold text-blue-400">{successData.hackathon_track}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-500 font-semibold">Registration / Roll No:</span>
                <span className="font-mono text-slate-200">{successData.reg_no}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-500 font-semibold">College / Institute:</span>
                <span className="text-slate-200">{successData.college_name}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-500 font-semibold">Participation:</span>
                <span className="text-slate-200">{successData.participation_type} {successData.team_name ? `(Team: ${successData.team_name})` : ''}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Confirmation Sent To:</span>
                <span className="text-emerald-400 font-mono">{successData.email}</span>
              </div>
            </div>

            {/* Email Dispatch Notice */}
            <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-800/50 text-left text-xs text-blue-300 space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-blue-200">
                <Mail className="w-4 h-4 text-blue-400" /> Automated Dual Email Dispatched:
              </div>
              <p>1. <strong>Participant Acknowledgement:</strong> Sent to <code className="text-white">{successData.email}</code> with rules and schedule.</p>
              <p>2. <strong>Internal Company Alert:</strong> Delivered to <code className="text-white">contact@actinura.com</code> with your registration docket.</p>
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <Link
                to="/hackathons"
                className="flex-1 py-3.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-colors text-center"
              >
                Back to Hackathon Portal
              </Link>
              <Link
                to="/"
                className="flex-1 py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white transition-all shadow-lg text-center"
              >
                Return to Academy Home
              </Link>
            </div>

          </div>

        </div>
      </div>
    );
  }

  // REGISTRATION FORM VIEW
  return (
    <div className="bg-slate-950 min-h-screen py-16 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header Breadcrumb */}
        <Link
          to="/hackathons"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Hackathon Details
        </Link>

        {/* Title Block */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-400 text-xs font-semibold uppercase">
            <Trophy className="w-3.5 h-3.5" />
            Official Registration Portal
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Register for Actinura National Hackathon 2026
          </h1>
          <p className="text-sm text-slate-400">
            Fill out the details below. Registration is 100% free. Upon submission, an instant confirmation will be sent to your email and the Actinura organizing committee.
          </p>
        </div>

        {serverError && (
          <div className="p-4 rounded-2xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-8">
          
          {/* Section 1: Participant Identity */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <User className="w-5 h-5 text-blue-400" />
              1. Candidate / Team Lead Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  className={`w-full p-3 rounded-xl bg-slate-950 border ${errors.full_name ? 'border-rose-500' : 'border-slate-800'} text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
                {errors.full_name && <p className="text-[11px] text-rose-400 mt-1">{errors.full_name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="name@college.edu or gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full p-3 rounded-xl bg-slate-950 border ${errors.email ? 'border-rose-500' : 'border-slate-800'} text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
                {errors.email && <p className="text-[11px] text-rose-400 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Phone Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="+91 9876543210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`w-full p-3 rounded-xl bg-slate-950 border ${errors.phone ? 'border-rose-500' : 'border-slate-800'} text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
                {errors.phone && <p className="text-[11px] text-rose-400 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  College Reg / Roll No <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. 21B91A0589 or EMP-401"
                  value={formData.reg_no}
                  onChange={(e) => setFormData({ ...formData, reg_no: e.target.value })}
                  className={`w-full p-3 rounded-xl bg-slate-950 border ${errors.reg_no ? 'border-rose-500' : 'border-slate-800'} text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
                {errors.reg_no && <p className="text-[11px] text-rose-400 mt-1">{errors.reg_no}</p>}
              </div>

            </div>
          </div>

          {/* Section 2: College & Academic Background */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <Building className="w-5 h-5 text-cyan-400" />
              2. Academic / Institution Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  College / University / Organization <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. National Institute of Technology, JNTU, IIT, etc."
                  value={formData.college_name}
                  onChange={(e) => setFormData({ ...formData, college_name: e.target.value })}
                  className={`w-full p-3 rounded-xl bg-slate-950 border ${errors.college_name ? 'border-rose-500' : 'border-slate-800'} text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
                {errors.college_name && <p className="text-[11px] text-rose-400 mt-1">{errors.college_name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Degree & Branch
                </label>
                <input
                  type="text"
                  placeholder="e.g. B.Tech Computer Science"
                  value={formData.degree_branch}
                  onChange={(e) => setFormData({ ...formData, degree_branch: e.target.value })}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Year of Study
                </label>
                <select
                  value={formData.year_of_study}
                  onChange={(e) => setFormData({ ...formData, year_of_study: e.target.value })}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {YEAR_OPTIONS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>

            </div>
          </div>

          {/* Section 3: Participation Type & Track */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <Users className="w-5 h-5 text-emerald-400" />
              3. Participation Mode & Challenge Track
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Participation Mode
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['Individual', 'Team'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFormData({ ...formData, participation_type: mode })}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                        formData.participation_type === mode
                          ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {mode === 'Individual' ? 'Solo Developer' : 'Team (2-4 Members)'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Selected Track / Arena <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.hackathon_track}
                  onChange={(e) => setFormData({ ...formData, hackathon_track: e.target.value })}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {TRACK_OPTIONS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* Conditional Team Details */}
            {formData.participation_type === 'Team' && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                      Team Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. ByteForce Innovators"
                      value={formData.team_name}
                      onChange={(e) => setFormData({ ...formData, team_name: e.target.value })}
                      className={`w-full p-3 rounded-xl bg-slate-900 border ${errors.team_name ? 'border-rose-500' : 'border-slate-800'} text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {errors.team_name && <p className="text-[11px] text-rose-400 mt-1">{errors.team_name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                      Team Size (Including Lead)
                    </label>
                    <select
                      value={formData.team_size}
                      onChange={(e) => setFormData({ ...formData, team_size: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="2">2 Members</option>
                      <option value="3">3 Members</option>
                      <option value="4">4 Members (Max)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Team Members (Names & Roll Numbers) <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows="2"
                    placeholder="e.g. 1. Ananya (21B91A0590), 2. Sai Teja (21B91A0591)"
                    value={formData.team_members}
                    onChange={(e) => setFormData({ ...formData, team_members: e.target.value })}
                    className={`w-full p-3 rounded-xl bg-slate-900 border ${errors.team_members ? 'border-rose-500' : 'border-slate-800'} text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  />
                  {errors.team_members && <p className="text-[11px] text-rose-400 mt-1">{errors.team_members}</p>}
                </div>
              </div>
            )}

            {/* Optional Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  GitHub Profile / Portfolio (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/your-username"
                  value={formData.github_profile}
                  onChange={(e) => setFormData({ ...formData, github_profile: e.target.value })}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Project Title / Rough Idea (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. AI-Powered Smart Grid Monitor"
                  value={formData.project_title_idea}
                  onChange={(e) => setFormData({ ...formData, project_title_idea: e.target.value })}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

          </div>

          {/* Terms Agreement */}
          <div className="pt-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.agree_terms}
                onChange={(e) => setFormData({ ...formData, agree_terms: e.target.checked })}
                className="mt-1 w-4 h-4 rounded text-blue-600 focus:ring-blue-500 bg-slate-950 border-slate-700"
              />
              <span className="text-xs text-slate-400 leading-relaxed">
                I agree to the <Link to="/terms" className="text-blue-400 hover:underline">Hackathon Code of Conduct</Link> and authorize Actinura Tech Academy to send event communications, Discord invite links, and result announcements to my registered email.
              </span>
            </label>
            {errors.agree_terms && <p className="text-[11px] text-rose-400 mt-1">{errors.agree_terms}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Registering & Generating Confirmation...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Complete Free Registration & Receive Confirmation</span>
              </>
            )}
          </button>

        </form>

      </div>
    </div>
  );
}
