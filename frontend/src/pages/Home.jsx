import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Code2, Cpu, Shield, Database, Award, Users, BookOpen } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import { fetchCourses, fetchFaqs } from '../services/api';

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    fetchCourses().then((data) => setCourses(data.slice(0, 3)));
    fetchFaqs().then((data) => setFaqs(data.slice(0, 4)));
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-20 pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.18),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-900/40 border border-blue-700/50 text-blue-300 text-xs font-semibold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                Industry-Ready Technology Education
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                Master High-Impact <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Engineering Skills
                </span>
              </h1>

              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                Actinura Tech Academy provides rigorous, lab-focused training in Full-Stack Web Development, Cloud DevOps, AI & Data Science, and Cybersecurity. Built for ambitious developers and career switchers.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-xl shadow-blue-600/30 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                  Register Now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/courses"
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold px-7 py-3.5 rounded-xl transition-all"
                >
                  Explore Courses
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-6 text-slate-300">
                <div>
                  <div className="text-2xl font-bold text-white">70%</div>
                  <div className="text-xs text-slate-400">Practical Lab Work</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">1-on-1</div>
                  <div className="text-xs text-slate-400">Technical Reviews</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">Live</div>
                  <div className="text-xs text-slate-400">Capstone Projects</div>
                </div>
              </div>
            </div>

            {/* Hero Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl p-1 bg-gradient-to-b from-blue-500/30 via-slate-800 to-slate-900 shadow-2xl">
                <div className="rounded-[22px] overflow-hidden bg-slate-900 p-6 space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800 text-xs text-slate-400">
                    <span className="font-mono text-blue-400">actinura-lab-terminal</span>
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400" /> Active Session</span>
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="text-slate-400">$ actinura start-lab --stack=modern-web</div>
                    <div className="text-emerald-400">✓ React 18 & Tailwind Architecture loaded</div>
                    <div className="text-emerald-400">✓ PostgreSQL connection pool verified (port 5432)</div>
                    <div className="text-emerald-400">✓ Express REST API listening on port 5000</div>
                    <div className="text-blue-300">→ Starting Full-Stack Capstone Development...</div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-white">New Admissions Open</div>
                      <div className="text-xs text-slate-400">Limited seats per cohort</div>
                    </div>
                    <Link
                      to="/register"
                      className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                      Register Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: ACADEMY INTRODUCTION */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600">Why Actinura Tech Academy</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Bridging the Gap Between Code Concepts & Industry Delivery
            </h3>
            <p className="text-slate-600 leading-relaxed text-base">
              Traditional courses teach syntax; Actinura prepares you for real-world software engineering environments with production-grade tooling, design patterns, and architecture standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                <Code2 className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Concept-Driven Learning</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Deep architectural foundations before writing code. Understand how browsers, memory, protocols, and databases actually operate under heavy load.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center mb-6">
                <Cpu className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Hands-On Practical Labs</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every theoretical concept is reinforced with structured code labs, unit testing drills, and step-by-step problem sets.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Security & Production Rigor</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Learn to write clean, maintainable, and secure software incorporating OWASP standards, role authorization, and scalable database schemas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED COURSES */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Featured Programs</span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">Explore Approved Offerings</h2>
            </div>
            <Link
              to="/courses"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View Full Course Catalogue <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: ADMISSIONS PROCESS */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Simple Onboarding</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              How Course Registration Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Select Program', desc: 'Browse the course catalogue and choose the learning track tailored to your career goal.' },
              { step: '02', title: 'Register Online', desc: 'Click Register Now and submit your contact details and background experience.' },
              { step: '03', title: 'Admissions Review', desc: 'An academic advisor reviews your learning goals and confirms batch availability.' },
              { step: '04', title: 'Begin Learning', desc: 'Receive your syllabus schedule, repository access, and commence your hands-on journey.' },
            ].map((s, idx) => (
              <div key={idx} className="relative p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-3xl font-black text-blue-600/30 mb-2 font-mono">{s.step}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-105"
            >
              Register Now For Upcoming Batches <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5: FAQ PREVIEW */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Got Questions?</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.id || index}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left px-6 py-4 flex items-center justify-between text-slate-900 font-semibold text-sm hover:text-blue-600 transition-colors"
                >
                  <span>{faq.question}</span>
                  <span className="text-blue-600 text-lg font-bold ml-4">{openFaq === index ? '−' : '+'}</span>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/faqs" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
              View all FAQs →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
