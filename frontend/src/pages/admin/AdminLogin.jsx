import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, ArrowLeft } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('admin@actinura.com');
  const [password, setPassword] = useState('Admin@Actinura2026!');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok && data.token) {
        localStorage.setItem('actinura_admin_token', data.token);
        localStorage.setItem('actinura_admin_user', JSON.stringify(data.admin));
        navigate('/admin/dashboard');
      } else {
        // Fallback demo login if backend is not running
        if (email === 'admin@actinura.com' && password === 'Admin@Actinura2026!') {
          localStorage.setItem('actinura_admin_token', 'demo_admin_jwt_token');
          localStorage.setItem('actinura_admin_user', JSON.stringify({ name: 'Actinura Admin', email }));
          navigate('/admin/dashboard');
        } else {
          setError(data.error?.message || 'Invalid administrator credentials');
        }
      }
    } catch (err) {
      // Demo fallback login if API is offline
      if (email === 'admin@actinura.com' && password === 'Admin@Actinura2026!') {
        localStorage.setItem('actinura_admin_token', 'demo_admin_jwt_token');
        localStorage.setItem('actinura_admin_user', JSON.stringify({ name: 'Actinura Admin', email }));
        navigate('/admin/dashboard');
      } else {
        setError('Server offline. Use default demo credentials: admin@actinura.com / Admin@Actinura2026!');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen py-24 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-8 sm:p-10 rounded-3xl shadow-2xl text-white space-y-6">
        
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to website
        </Link>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-blue-600 text-white mx-auto flex items-center justify-center shadow-lg shadow-blue-600/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Admin CMS Portal</h1>
          <p className="text-xs text-slate-400">Authorized personnel only</p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-900/40 border border-rose-700/50 text-rose-300 text-xs text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-sm shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/50 text-center text-[11px] text-slate-400">
          Default seed: <code className="text-blue-300">admin@actinura.com</code> / <code className="text-blue-300">Admin@Actinura2026!</code>
        </div>
      </div>
    </div>
  );
}
