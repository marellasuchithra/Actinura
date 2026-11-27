import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Compass, BookOpenCheck, ShieldAlert, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">About Actinura</span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
            Empowering Modern Software Builders
          </h1>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            Actinura Tech Academy was founded on a simple principle: software engineering is learned by building, breaking, and shipping real systems under production constraints.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">Our Mission</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To deliver uncompromising, industry-aligned technology education that transforms aspiring developers into skilled, autonomous engineers capable of contributing to production codebases from day one.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-600 flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">Our Vision</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To become a benchmark technical academy known for rigor, practical depth, ethical practices, and graduates who excel in full-stack engineering, cloud infrastructure, and AI engineering.
            </p>
          </div>
        </div>

        {/* Pedagogy Philosophy */}
        <div className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-sm mb-16 space-y-6">
          <div className="flex items-center gap-3">
            <BookOpenCheck className="w-7 h-7 text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-900">Our Teaching Philosophy</h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            We reject the "passive video lecture" model. Our programs are centered on active learning:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">1.</span>
              <span><strong>Concept Clarity:</strong> Core computing principles and system architecture before tools.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">2.</span>
              <span><strong>Lab-First Drills:</strong> Over 70% of course time is spent inside real code editors and terminals.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">3.</span>
              <span><strong>Code Reviews:</strong> Detailed line-by-line feedback on readability, performance, and security.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">4.</span>
              <span><strong>Production Rigor:</strong> Writing automated tests, Git hygiene, and CI/CD automated deployments.</span>
            </li>
          </ul>
        </div>

        {/* Transparency Disclaimer */}
        <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-600 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-slate-800">
            <ShieldAlert className="w-4 h-4 text-slate-600" />
            <span>Ethical Commitment & Transparency Notice</span>
          </div>
          <p>
            Actinura Tech Academy commits to honest representation. We do not manufacture fake placement statistics or job guarantees. Our curriculum is designed to impart verified, real-world competence.
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-105"
          >
            Register Now For Upcoming Batches <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
