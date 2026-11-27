import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { FALLBACK_FAQS } from '../../services/api';

export default function AdminFAQs() {
  const [faqs, setFaqs] = useState(FALLBACK_FAQS);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!question || !answer) return;
    setFaqs([...faqs, { id: String(Date.now()), question, answer }]);
    setQuestion('');
    setAnswer('');
  };

  const handleDelete = (id) => {
    setFaqs(faqs.filter(f => f.id !== id));
  };

  return (
    <div className="bg-slate-100 min-h-screen p-6 sm:p-10">
      <div className="max-w-4xl mx-auto space-y-8">
        <Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-800">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </Link>

        {/* Add FAQ Form */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900">Add New FAQ</h2>
          <form onSubmit={handleAdd} className="space-y-3 text-xs">
            <input
              type="text"
              placeholder="Question..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full p-3 border rounded-xl"
              required
            />
            <textarea
              placeholder="Answer..."
              rows={3}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full p-3 border rounded-xl"
              required
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl text-xs shadow-md"
            >
              Add FAQ
            </button>
          </form>
        </div>

        {/* FAQ List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100">
          {faqs.map((f) => (
            <div key={f.id} className="p-5 flex items-start justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">{f.question}</h4>
                <p className="text-xs text-slate-600">{f.answer}</p>
              </div>
              <button
                onClick={() => handleDelete(f.id)}
                className="text-rose-500 hover:text-rose-700 p-2"
                title="Delete FAQ"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
