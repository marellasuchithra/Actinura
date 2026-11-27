import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, CheckCircle, ChevronDown, ChevronUp, ArrowRight, ShieldCheck, CreditCard } from 'lucide-react';
import { fetchCourseBySlug } from '../services/api';

export default function CourseDetails() {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openModule, setOpenModule] = useState(0);

  useEffect(() => {
    fetchCourseBySlug(slug).then((data) => {
      setCourse(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return <div className="py-32 text-center text-slate-500 text-sm">Loading course details...</div>;
  }

  if (!course) {
    return (
      <div className="py-32 text-center max-w-md mx-auto px-4">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Course Not Found</h2>
        <p className="text-sm text-slate-600 mb-6">The requested course could not be located in our catalogue.</p>
        <Link to="/courses" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
          <ArrowLeft className="w-4 h-4" /> Return to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Course Header Banner */}
      <div className="relative bg-slate-950 text-white pt-12 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-slate-950 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link to="/courses" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to all programs
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white">
                  {course.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  {course.level} Level
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  {course.format}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                {course.title}
              </h1>

              <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
                {course.description}
              </p>

              <div className="pt-2 flex items-center gap-6 text-xs text-slate-400">
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-blue-400" /> {course.duration}</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-blue-400" /> Admissions Open</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Practical Labs Included</span>
              </div>
            </div>

            {/* Course Image Preview */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900">
                <img
                  src={course.image_url}
                  alt={course.title}
                  width="640"
                  height="360"
                  className="w-full h-56 object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/courses/full-stack-web-development.jpg';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Details & Syllabus */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Learning Outcomes */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6">What You Will Master</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(course.learning_outcomes || []).map((outcome, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 leading-snug">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Syllabus Modules */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Course Syllabus & Curriculum Modules</h2>
              <div className="space-y-3">
                {(course.modules || []).map((mod, index) => (
                  <div key={mod.id || index} className="border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenModule(openModule === index ? null : index)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left font-semibold text-sm text-slate-900 hover:bg-slate-50 transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold">
                          {index + 1}
                        </span>
                        {mod.module_title}
                      </span>
                      {openModule === index ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </button>
                    {openModule === index && (
                      <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                        {mod.module_description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Prerequisites */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Prerequisites</h2>
              <ul className="list-disc list-inside space-y-2 text-sm text-slate-600">
                {(course.prerequisites || []).map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
            </div>

          </div>

          {/* Right Column: Sticky Registration Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white p-6 rounded-2xl border border-slate-200 shadow-lg space-y-6">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tuition & Fees</span>
                <div className="text-3xl font-black text-slate-900 mt-1">
                  {Number(course.fees ?? 0) === 0 ? '₹0 (Free)' : `₹${Number(course.fees).toLocaleString('en-IN')}`}
                </div>
                <div className="text-xs text-slate-500 mt-1">{Number(course.fees ?? 0) === 0 ? '100% Sponsored / Free Enrollment' : 'Flexible installment options available'}</div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100 text-xs text-slate-600">
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="font-medium text-slate-500">Duration:</span>
                  <span className="font-semibold text-slate-800">{course.duration}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="font-medium text-slate-500">Delivery Format:</span>
                  <span className="font-semibold text-slate-800">{course.format}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="font-medium text-slate-500">Batch Status:</span>
                  <span className="font-semibold text-emerald-600">Admissions Open</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="font-medium text-slate-500">Practical Labs:</span>
                  <span className="font-semibold text-slate-800">Yes (70% hands-on)</span>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  to={`/register?course=${encodeURIComponent(course.slug)}`}
                  className="w-full block text-center py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Register Now
                </Link>

                <Link
                  to={`/checkout?course=${encodeURIComponent(course.slug)}`}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs transition-colors"
                >
                  <CreditCard className="w-4 h-4 text-slate-500" />
                  Proceed to Checkout
                </Link>
              </div>

              <p className="text-[11px] text-center text-slate-400 leading-tight">
                Admissions consultation and batch schedules are confirmed within 24 hours of submission.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
