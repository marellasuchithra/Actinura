import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Edit2, Trash2, Eye, Check } from 'lucide-react';
import { FALLBACK_COURSES } from '../../services/api';

export default function AdminCourses() {
  const [courses, setCourses] = useState(FALLBACK_COURSES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: '',
    slug: '',
    short_description: '',
    category: 'Software Engineering',
    level: 'Beginner',
    duration: '12 Weeks',
    format: 'Online',
    fees: 0,
    image_url: '/courses/full-stack-web-development.jpg'
  });

  const handleAdd = (e) => {
    e.preventDefault();
    const created = {
      ...newCourse,
      id: String(Date.now()),
      is_published: true,
      status: 'Open for Enquiries',
      modules: []
    };
    setCourses([created, ...courses]);
    setShowAddModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this course offering?')) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen p-6 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="flex items-center justify-between">
          <Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-800">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </Link>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-md"
          >
            <Plus className="w-4 h-4" /> Add New Course
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h1 className="text-xl font-bold text-slate-900">Course Catalogue Management</h1>
            <p className="text-xs text-slate-500 mt-1">Manage published courses, pricing, modules, and cover visuals</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-3 px-6">Course</th>
                  <th className="py-3 px-6">Category</th>
                  <th className="py-3 px-6">Level / Format</th>
                  <th className="py-3 px-6">Fees</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {courses.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/80">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img src={c.image_url} alt="" className="w-12 h-8 rounded object-cover bg-slate-900" />
                        <div>
                          <span className="font-semibold text-slate-900 block">{c.title}</span>
                          <span className="text-[10px] text-slate-400 font-mono">{c.slug}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">{c.category}</td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-slate-800">{c.level}</span>
                      <span className="text-slate-400 block text-[10px]">{c.format}</span>
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-900">₹{Number(c.fees || 0).toLocaleString('en-IN')}</td>
                    <td className="py-4 px-6">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                        Published
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <Link to={`/courses/${c.slug}`} className="p-1.5 rounded hover:bg-slate-100 inline-block text-slate-500" title="View Public Page">
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button onClick={() => handleDelete(c.id)} className="p-1.5 rounded hover:bg-rose-50 text-rose-500" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full p-8 rounded-3xl shadow-2xl space-y-5">
            <h2 className="text-lg font-bold text-slate-900">Add New Academy Course</h2>
            <form onSubmit={handleAdd} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Course Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AI & Prompt Engineering"
                  value={newCourse.title}
                  onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                  className="w-full p-2.5 border rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Short Description</label>
                <textarea
                  required
                  rows={2}
                  value={newCourse.short_description}
                  onChange={(e) => setNewCourse({ ...newCourse, short_description: e.target.value })}
                  className="w-full p-2.5 border rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Level</label>
                  <select
                    value={newCourse.level}
                    onChange={(e) => setNewCourse({ ...newCourse, level: e.target.value })}
                    className="w-full p-2.5 border rounded-lg"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Format</label>
                  <select
                    value={newCourse.format}
                    onChange={(e) => setNewCourse({ ...newCourse, format: e.target.value })}
                    className="w-full p-2.5 border rounded-lg"
                  >
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border rounded-lg text-slate-600 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg font-semibold"
                >
                  Save Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
