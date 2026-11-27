import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Terminal, GitBranch, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

export default function LearningApproach() {
  const steps = [
    { title: 'Foundational Theory & Architecture', desc: 'Understand how HTTP, operating systems, memory, and databases work under the hood before writing framework code.', icon: Layers },
    { title: 'Interactive Code Labs', desc: 'Hands-on terminal and editor sessions where you implement algorithms, API endpoints, and relational queries step by step.', icon: Terminal },
    { title: 'Git Workflows & Team PRs', desc: 'Simulate industry software teams using branching strategies, pull request reviews, and continuous integration testing.', icon: GitBranch },
    { title: 'Production Capstone Shipping', desc: 'Deploy full-stack web and cloud systems with monitoring, SSL certificates, database migrations, and performance audits.', icon: Cpu },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Methodology</span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mt-1">Our Learning Approach</h1>
          <p className="text-slate-600 text-sm mt-3">
            How we take you from theoretical concepts to production-grade engineering mastery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex gap-5">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-3xl text-center space-y-6">
          <h2 className="text-2xl font-bold">Ready to Experience Practical Learning?</h2>
          <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
            Join our upcoming cohort and build real, scalable systems alongside experienced mentors.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-500/30"
          >
            Register Now <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
