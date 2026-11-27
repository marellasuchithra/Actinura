import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-slate-50 min-h-screen py-32 flex items-center justify-center px-4">
      <div className="bg-white max-w-md w-full p-10 rounded-3xl border border-slate-200 shadow-xl text-center space-y-6">
        <div className="text-6xl font-black text-blue-600 font-mono">404</div>
        <h1 className="text-2xl font-bold text-slate-900">Page Not Found</h1>
        <p className="text-xs text-slate-500 leading-relaxed">
          The requested page could not be located on the Actinura Tech Academy portal.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-6 py-3 rounded-xl transition-all shadow-md"
        >
          <Home className="w-4 h-4" /> Return to Home
        </Link>
      </div>
    </div>
  );
}
