import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import { fetchCourses } from '../services/api';

const CATEGORIES = ['All', 'Software Engineering', 'Cloud & Infrastructure', 'Data & AI', 'Security', 'Mobile Development'];
const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const FORMATS = ['All', 'Online', 'Offline', 'Hybrid'];

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedFormat, setSelectedFormat] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetchCourses().then((data) => {
      if (isMounted) {
        setCourses(data);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, []);

  const resetFilters = useCallback(() => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedLevel('All');
    setSelectedFormat('All');
  }, []);

  const filteredCourses = useMemo(() => {
    const term = search.trim().toLowerCase();
    return courses.filter((c) => {
      const matchesSearch = !term ||
        (c.title && c.title.toLowerCase().includes(term)) ||
        (c.short_description && c.short_description.toLowerCase().includes(term)) ||
        (c.category && c.category.toLowerCase().includes(term));
      const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
      const matchesLevel = selectedLevel === 'All' || c.level === selectedLevel;
      const matchesFormat = selectedFormat === 'All' || c.format === selectedFormat;
      return matchesSearch && matchesCategory && matchesLevel && matchesFormat;
    });
  }, [courses, search, selectedCategory, selectedLevel, selectedFormat]);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Curriculum</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
            Technology Programs & Courses
          </h1>
          <p className="text-slate-600 text-sm mt-3">
            Browse our approved technical training tracks. Every course includes industry-level syllabus, labs, and interactive mentorship.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-10 space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search programs by keyword, technology, or topic..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-slate-800 placeholder-slate-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Experience Level</label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>{lvl}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Delivery Format</label>
              <select
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {FORMATS.map((fmt) => (
                  <option key={fmt} value={fmt}>{fmt}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <div className="py-20 text-center text-slate-500 text-sm flex flex-col items-center justify-center">
            <div className="w-8 h-8 border-3 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-3" />
            Loading courses...
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-2xl border border-slate-200 p-8">
            <p className="text-slate-600 font-medium">No courses found matching your search criteria.</p>
            <button
              onClick={resetFilters}
              className="mt-4 text-xs font-semibold text-blue-600 hover:text-blue-700 inline-block px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
