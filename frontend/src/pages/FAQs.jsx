import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ArrowRight } from 'lucide-react';
import { fetchFaqs } from '../services/api';

export default function FAQs() {
  const [faqs, setFaqs] = useState([]);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    fetchFaqs().then((data) => setFaqs(data));
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Help & Answers</span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mt-1">Frequently Asked Questions</h1>
          <p className="text-slate-600 text-sm mt-3">
            Find immediate answers regarding academy programs, registration, schedules, and labs.
          </p>
        </div>

        <div className="space-y-4 mb-16">
          {faqs.map((faq, idx) => (
            <div key={faq.id || idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left p-6 flex items-center justify-between font-semibold text-sm text-slate-900 hover:text-blue-600 transition-colors"
              >
                <span>{faq.question}</span>
                <span className="text-blue-600 font-bold ml-4 text-base">{openFaq === idx ? '−' : '+'}</span>
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-6 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 text-center space-y-4">
          <h3 className="text-lg font-bold text-blue-950">Have a specific question not listed here?</h3>
          <p className="text-xs text-blue-700 max-w-md mx-auto">
            Our academic counselors are available to clarify your career trajectory and course fit.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-5 py-2.5 rounded-xl shadow-md"
          >
            Register Now for Academic Counseling <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
