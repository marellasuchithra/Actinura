import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, UserCheck, HelpCircle, LogOut, ArrowRight, CheckCircle2, CreditCard, RotateCcw } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalCourses: 5,
    publishedCourses: 5,
    totalEnquiries: 0,
    hackathonCount: 0,
    newEnquiries: 0,
    totalPayments: 4,
    grossRevenue: 178200
  });

  const [activeTab, setActiveTab] = useState('overview');
  const [registrationSubTab, setRegistrationSubTab] = useState('courses'); // 'courses' | 'hackathons'
  const [recentRegistrations, setRecentRegistrations] = useState([]);
  const [hackathonRegistrations, setHackathonRegistrations] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('actinura_admin_token');
    const headers = token ? { 'Authorization': `Bearer ${token}` } : {};

    // 1. Fetch live courses count
    fetch('http://localhost:5000/api/courses')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setStats(prev => ({
            ...prev,
            totalCourses: data.length,
            publishedCourses: data.filter(c => c.is_published !== false).length
          }));
        }
      })
      .catch(() => {});

    // 2. Fetch live enquiries
    fetch('http://localhost:5000/api/enquiries', { headers })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setRecentRegistrations(data);
          setStats(prev => ({ ...prev, totalEnquiries: data.length }));
        }
      })
      .catch(() => {});

    // 3. Fetch live hackathons
    fetch('http://localhost:5000/api/hackathons/registrations')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setHackathonRegistrations(data);
          setStats(prev => ({ ...prev, hackathonCount: data.length }));
        }
      })
      .catch(() => {});
  }, []);

  const [payments, setPayments] = useState([
    { id: 'p1', order_id: 'order_DA9812401', payment_id: 'pay_9812401', learner: 'Aarav Patel', course: 'Full-Stack Web Dev', amount: 40500, status: 'captured', receipt: 'REC-FS-01', date: '2026-11-08' },
    { id: 'p2', order_id: 'order_CC8710293', payment_id: 'pay_8710293', learner: 'Priya Sharma', course: 'Cloud Computing & DevOps', amount: 45000, status: 'captured', receipt: 'REC-CC-02', date: '2026-11-07' },
    { id: 'p3', order_id: 'order_DS1209384', payment_id: 'pay_1209384', learner: 'Rohan Deshmukh', course: 'Data Science & AI', amount: 49500, status: 'captured', receipt: 'REC-DS-03', date: '2026-11-06' },
    { id: 'p4', order_id: 'order_CY9823412', payment_id: 'pay_9823412', learner: 'Meera Iyer', course: 'Cybersecurity', amount: 43200, status: 'refunded', receipt: 'REC-CY-04', date: '2026-11-05' }
  ]);

  const handleLogout = () => {
    localStorage.removeItem('actinura_admin_token');
    localStorage.removeItem('actinura_admin_user');
    navigate('/admin/login');
  };

  const handleRefund = (orderId) => {
    if (confirm(`Authorize full refund for transaction ${orderId}?`)) {
      setPayments(payments.map(p => p.order_id === orderId ? { ...p, status: 'refunded' } : p));
      alert(`Refund authorized for order ${orderId}. Receipt updated.`);
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen flex flex-col md:flex-row">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-8">
          <div>
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest block">Administration</span>
            <span className="text-xl font-bold text-white tracking-tight">Actinura CMS</span>
          </div>

          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-colors text-left ${activeTab === 'overview' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </button>
            <Link to="/admin/courses" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 font-medium text-sm">
              <BookOpen className="w-4 h-4" /> Courses ({stats.totalCourses})
            </Link>
            <Link to="/admin/enquiries" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 font-medium text-sm">
              <UserCheck className="w-4 h-4" /> Registrations ({stats.totalEnquiries + (stats.hackathonCount || 0)})
            </Link>
            <button
              onClick={() => setActiveTab('payments')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-colors text-left ${activeTab === 'payments' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <CreditCard className="w-4 h-4" /> Payments & Audits
            </button>
            <Link to="/admin/faqs" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 font-medium text-sm">
              <HelpCircle className="w-4 h-4" /> FAQs
            </Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-800 space-y-3">
          <Link to="/" className="text-xs text-slate-400 hover:text-white flex items-center justify-between">
            <span>View Public Site</span> →
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 text-rose-400 hover:text-rose-300 text-xs font-semibold py-2"
          >
            <LogOut className="w-4 h-4" /> Logout Session
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 space-y-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {activeTab === 'overview' ? 'Dashboard Overview' : 'Payment & Financial Audit'}
            </h1>
            <p className="text-xs text-slate-500 mt-1">Real-time academy management, prospective learner applications & transactions</p>
          </div>
          <div className="flex gap-2">
            <Link
              to="/admin/courses"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-md"
            >
              + Add Course
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Courses</span>
            <div className="text-3xl font-black text-slate-900 mt-2">{stats.totalCourses}</div>
            <div className="text-[11px] text-emerald-600 mt-1">All {stats.publishedCourses} Published</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Registrations</span>
            <div className="text-3xl font-black text-slate-900 mt-2">{stats.totalEnquiries + (stats.hackathonCount || 0)}</div>
            <div className="text-[11px] text-blue-600 mt-1">{stats.totalEnquiries} Courses • {stats.hackathonCount} Hackathon</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Paid Enrolments</span>
            <div className="text-3xl font-black text-emerald-600 mt-2">{payments.filter(p => p.status === 'captured').length}</div>
            <div className="text-[11px] text-slate-500 mt-1">Verified Razorpay orders</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">System Security</span>
            <div className="text-lg font-bold text-emerald-600 mt-3 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" /> Operational
            </div>
            <div className="text-[11px] text-slate-500 mt-1">HSTS & CSP Active</div>
          </div>
        </div>

        {activeTab === 'overview' ? (
          /* Recent Registrations Table with tabs */
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Live Registrations & Applications</h2>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => setRegistrationSubTab('courses')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      registrationSubTab === 'courses'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Course Applications ({recentRegistrations.length})
                  </button>
                  <button
                    onClick={() => setRegistrationSubTab('hackathons')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      registrationSubTab === 'hackathons'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Hackathon Entries ({hackathonRegistrations.length})
                  </button>
                </div>
              </div>
              <Link to="/admin/enquiries" className="text-xs font-semibold text-blue-600 hover:text-blue-700 self-start sm:self-center">
                Manage All Registrations →
              </Link>
            </div>

            <div className="overflow-x-auto">
              {registrationSubTab === 'courses' ? (
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-100">
                    <tr>
                      <th className="py-3 px-6">Learner Name</th>
                      <th className="py-3 px-6">Email Address</th>
                      <th className="py-3 px-6">Course Track</th>
                      <th className="py-3 px-6">Status</th>
                      <th className="py-3 px-6">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {recentRegistrations.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="py-8 text-center text-slate-400">
                          No course applications received yet.
                        </td>
                      </tr>
                    ) : (
                      recentRegistrations.slice(0, 10).map((r) => (
                        <tr key={r.id} className="hover:bg-slate-50/80">
                          <td className="py-3.5 px-6 font-semibold text-slate-900">{r.name}</td>
                          <td className="py-3.5 px-6">{r.email}</td>
                          <td className="py-3.5 px-6 font-medium text-blue-600">{r.course_title || 'General Technical Track'}</td>
                          <td className="py-3.5 px-6">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                              r.status === 'New' ? 'bg-amber-100 text-amber-800' :
                              r.status === 'Contacted' ? 'bg-blue-100 text-blue-800' :
                              'bg-emerald-100 text-emerald-800'
                            }`}>
                              {r.status || 'New'}
                            </span>
                          </td>
                          <td className="py-3.5 px-6 text-slate-400">
                            {r.created_at ? new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-100">
                    <tr>
                      <th className="py-3 px-6">Reg ID</th>
                      <th className="py-3 px-6">Participant / Team</th>
                      <th className="py-3 px-6">Track</th>
                      <th className="py-3 px-6">College & Reg No</th>
                      <th className="py-3 px-6">Status</th>
                      <th className="py-3 px-6">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {hackathonRegistrations.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="py-8 text-center text-slate-400">
                          No hackathon entries submitted yet.
                        </td>
                      </tr>
                    ) : (
                      hackathonRegistrations.slice(0, 10).map((h) => (
                        <tr key={h.id || h.registration_id} className="hover:bg-slate-50/80">
                          <td className="py-3.5 px-6 font-mono font-bold text-blue-600">{h.registration_id}</td>
                          <td className="py-3.5 px-6">
                            <span className="font-semibold text-slate-900 block">{h.full_name}</span>
                            <span className="text-[11px] text-slate-400">{h.email}</span>
                          </td>
                          <td className="py-3.5 px-6 font-medium text-slate-700">{h.hackathon_track}</td>
                          <td className="py-3.5 px-6">
                            <span className="text-slate-800 block">{h.college_name}</span>
                            <span className="text-[11px] font-mono text-slate-400">{h.reg_no}</span>
                          </td>
                          <td className="py-3.5 px-6">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                              {h.status || 'Registered'}
                            </span>
                          </td>
                          <td className="py-3.5 px-6 text-slate-400">
                            {h.created_at ? new Date(h.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        ) : (
          /* Payments Audit Table */
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Transaction & Payment Records</h2>
                <p className="text-xs text-slate-400 mt-0.5">Audit log of tuition fees received via Razorpay</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-6">Order ID</th>
                    <th className="py-3 px-6">Learner</th>
                    <th className="py-3 px-6">Program</th>
                    <th className="py-3 px-6">Tuition Fee</th>
                    <th className="py-3 px-6">Status</th>
                    <th className="py-3 px-6">Receipt</th>
                    <th className="py-3 px-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {payments.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-mono font-medium text-slate-800">{p.order_id}</td>
                      <td className="py-3.5 px-6 font-semibold text-slate-900">{p.learner}</td>
                      <td className="py-3.5 px-6">{p.course}</td>
                      <td className="py-3.5 px-6 font-bold text-slate-900">₹{p.amount.toLocaleString('en-IN')}</td>
                      <td className="py-3.5 px-6">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                          p.status === 'captured' ? 'bg-emerald-100 text-emerald-800' :
                          p.status === 'refunded' ? 'bg-rose-100 text-rose-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 font-mono text-slate-500">{p.receipt}</td>
                      <td className="py-3.5 px-6">
                        {p.status === 'captured' && (
                          <button
                            onClick={() => handleRefund(p.order_id)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700"
                          >
                            <RotateCcw className="w-3 h-3" /> Refund
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
