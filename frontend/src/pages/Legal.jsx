import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Legal() {
  const { pathname } = useLocation();

  let title = 'Privacy Policy';
  let content = 'At Actinura Tech Academy, we value your privacy. We collect personal information (name, email, phone) strictly for admissions processing and course registration. We do not sell or share student data with third-party marketing brokers.';

  if (pathname === '/terms') {
    title = 'Terms and Conditions';
    content = 'By using this website and registering for courses at Actinura Tech Academy, you agree to abide by academic codes of conduct, intellectual property protection on academy course materials, and verified identification during batch enrollment.';
  } else if (pathname === '/refund') {
    title = 'Refund and Cancellation Policy';
    content = 'Course fee refunds are eligible up to 7 calendar days before the official cohort commencement date. Once practical lab credentials and repository access have been issued, tuition fees are non-refundable.';
  }

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-800 mb-8">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <h1 className="text-3xl font-extrabold text-slate-900">{title}</h1>
          <p className="text-sm text-slate-600 leading-relaxed">{content}</p>
          <div className="pt-6 border-t border-slate-100 text-xs text-slate-400">
            Last updated: November 2026 • Actinura Tech Academy Legal & Compliance Department
          </div>
        </div>
      </div>
    </div>
  );
}
