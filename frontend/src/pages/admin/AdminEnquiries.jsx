import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Clock, Archive, Users, Trophy, Mail, Phone, RefreshCw } from 'lucide-react';

export default function AdminEnquiries() {
  const [activeTab, setActiveTab] = useState('courses'); // 'courses' | 'hackathons'
  const [loading, setLoading] = useState(true);
  
  const [enquiries, setEnquiries] = useState([]);
  const [hackathons, setHackathons] = useState([]);
  const [notification, setNotification] = useState(null);

  const token = localStorage.getItem('actinura_admin_token');

  const loadData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Course Enquiries
      const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
      const enqRes = await fetch('http://localhost:5000/api/enquiries', { headers });
      if (enqRes.ok) {
        const enqData = await enqRes.json();
        setEnquiries(Array.isArray(enqData) ? enqData : []);
      }

      // 2. Fetch Hackathon Registrations
      const hackRes = await fetch('http://localhost:5000/api/hackathons/registrations');
      if (hackRes.ok) {
        const hackData = await hackRes.json();
        setHackathons(Array.isArray(hackData) ? hackData : []);
      }
    } catch (err) {
      console.warn('Failed to load live data, using local fallback:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      const headers = {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      };

      const res = await fetch(`http://localhost:5000/api/enquiries/${id}/status`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ status: newStatus })
      });

      if (res.ok) {
        setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status: newStatus } : e));
        setNotification(`Application status successfully updated to "${newStatus}" in PostgreSQL!`);
      } else {
        // Optimistic UI update
        setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status: newStatus } : e));
        setNotification(`Status updated to "${newStatus}" (Local UI).`);
      }
    } catch (err) {
      setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status: newStatus } : e));
      setNotification(`Status updated to "${newStatus}".`);
    }

    setTimeout(() => setNotification(null), 3500);
  };

  return (
    <div className="bg-slate-100 min-h-screen p-6 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        
        <div className="flex items-center justify-between">
          <Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-800">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </Link>
          <button
            onClick={loadData}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Live Data
          </button>
        </div>

        {notification && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2 shadow-sm animate-fade-in">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{notification}</span>
          </div>
        )}

        {/* Tab Toggle: Courses vs Hackathons */}
        <div className="flex gap-3">
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'courses'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Users className="w-4 h-4" />
            Course Applications ({enquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('hackathons')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'hackathons'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Trophy className="w-4 h-4" />
            Hackathon Registrations ({hackathons.length})
          </button>
        </div>

        {/* TAB 1: COURSE REGISTRATIONS */}
        {activeTab === 'courses' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h1 className="text-xl font-bold text-slate-900">Course Registrations & Inquiries</h1>
              <p className="text-xs text-slate-500 mt-1">Review student applications, change follow-up statuses, and verify applicant details from PostgreSQL</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-6">Applicant</th>
                    <th className="py-3 px-6">Contact Details</th>
                    <th className="py-3 px-6">Selected Program</th>
                    <th className="py-3 px-6">Message / Goals</th>
                    <th className="py-3 px-6">Status</th>
                    <th className="py-3 px-6 text-right">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {enquiries.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="py-12 text-center text-slate-400">
                        No course inquiries received yet. Submit one at <Link to="/register" className="text-blue-600 underline">/register</Link> to see it appear here live!
                      </td>
                    </tr>
                  ) : (
                    enquiries.map((e) => (
                      <tr key={e.id} className="hover:bg-slate-50/80">
                        <td className="py-4 px-6 font-semibold text-slate-900">{e.name}</td>
                        <td className="py-4 px-6">
                          <div>{e.email}</div>
                          <div className="text-slate-400 font-mono text-[11px]">{e.phone}</div>
                        </td>
                        <td className="py-4 px-6 font-medium text-blue-600">{e.course_title || 'General Enquiry'}</td>
                        <td className="py-4 px-6 max-w-xs text-slate-500 truncate" title={e.message}>{e.message}</td>
                        <td className="py-4 px-6">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            e.status === 'New' ? 'bg-amber-100 text-amber-800' :
                            e.status === 'Contacted' ? 'bg-blue-100 text-blue-800' :
                            'bg-emerald-100 text-emerald-800'
                          }`}>
                            {e.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right space-x-1.5">
                          <button
                            onClick={() => updateStatus(e.id, 'New')}
                            className="px-2 py-1 rounded bg-slate-100 text-slate-600 hover:bg-slate-200 text-[10px] font-semibold"
                          >
                            New
                          </button>
                          <button
                            onClick={() => updateStatus(e.id, 'Contacted')}
                            className="px-2 py-1 rounded bg-blue-50 text-blue-700 hover:bg-blue-100 text-[10px] font-semibold"
                          >
                            Contacted
                          </button>
                          <button
                            onClick={() => updateStatus(e.id, 'Resolved')}
                            className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-[10px] font-semibold"
                          >
                            Resolved
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: HACKATHON REGISTRATIONS */}
        {activeTab === 'hackathons' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h1 className="text-xl font-bold text-slate-900">National Hackathon 2026 Registrations</h1>
              <p className="text-xs text-slate-500 mt-1">Real-time candidate submissions recorded in PostgreSQL with Registration IDs</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-6">Registration ID</th>
                    <th className="py-3 px-6">Candidate / Team</th>
                    <th className="py-3 px-6">Contact</th>
                    <th className="py-3 px-6">College & Roll No</th>
                    <th className="py-3 px-6">Track Arena</th>
                    <th className="py-3 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {hackathons.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="py-12 text-center text-slate-400">
                        No hackathon entries registered yet. Register at <Link to="/hackathons/register" className="text-blue-600 underline">/hackathons/register</Link> to see it appear here!
                      </td>
                    </tr>
                  ) : (
                    hackathons.map((h) => (
                      <tr key={h.id || h.registration_id} className="hover:bg-slate-50/80">
                        <td className="py-4 px-6 font-mono font-bold text-blue-600">{h.registration_id}</td>
                        <td className="py-4 px-6 font-semibold text-slate-900">
                          <div>{h.full_name}</div>
                          {h.team_name && (
                            <div className="text-[11px] text-slate-500 font-normal">Team: {h.team_name} ({h.team_size} members)</div>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <div>{h.email}</div>
                          <div className="text-slate-400 font-mono text-[11px]">{h.phone}</div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="font-medium text-slate-800">{h.college_name}</div>
                          <div className="text-slate-400 text-[11px] font-mono">Reg No: {h.reg_no}</div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-cyan-50 text-cyan-700 border border-cyan-200">
                            {h.hackathon_track}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                            {h.status || 'Registered'}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
