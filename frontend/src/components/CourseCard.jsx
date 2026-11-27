import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { Clock, BookOpen, ArrowUpRight } from 'lucide-react';

const levelBadgeColors = {
  Beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Intermediate: 'bg-blue-50 text-blue-700 border-blue-200',
  Advanced: 'bg-purple-50 text-purple-700 border-purple-200',
};

function CourseCard({ course }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group will-change-transform">
      
      {/* Course Banner Image with explicit aspect ratio to prevent CLS */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
        <img
          src={course.image_url || '/courses/full-stack-web-development.jpg'}
          alt={course.title}
          width="640"
          height="360"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/courses/full-stack-web-development.jpg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
        
        {/* Category & Status Overlay */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-900/80 text-white backdrop-blur-md border border-slate-700">
            {course.category}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs pointer-events-none">
          <span className="font-medium bg-blue-600/90 backdrop-blur-sm px-2 py-0.5 rounded">
            {course.format}
          </span>
          <span className="flex items-center gap-1 text-slate-200">
            <Clock className="w-3.5 h-3.5" /> {course.duration}
          </span>
        </div>
      </div>

      {/* Course Info */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${levelBadgeColors[course.level] || 'bg-slate-100 text-slate-700'}`}>
              {course.level}
            </span>
            <span className="text-xs text-slate-400">Approved Course</span>
          </div>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            {Number(course.fees ?? 0) === 0 ? '₹0 Free' : `₹${Number(course.fees).toLocaleString('en-IN')}`}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-2">
          {course.title}
        </h3>

        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed mb-6 flex-1">
          {course.short_description}
        </p>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
          <Link
            to={`/courses/${course.slug}`}
            className="flex-1 text-center py-2.5 px-3 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors flex items-center justify-center gap-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <BookOpen className="w-3.5 h-3.5" />
            View Details
          </Link>
          <Link
            to={`/register?course=${encodeURIComponent(course.slug)}`}
            className="flex-1 text-center py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Register Now
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default memo(CourseCard);
