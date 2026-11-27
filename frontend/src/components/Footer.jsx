import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full overflow-hidden bg-white p-0.5 border border-blue-400/50 shadow-md shadow-blue-500/20 flex items-center justify-center shrink-0">
                <img
                  src="/actinura-logo.png"
                  alt="ACTINURA Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">ACTINURA</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 mb-6">
              Empowering aspiring engineers with industry-aligned, practical technology programs. Master full-stack software development, cloud infrastructure, AI, and cybersecurity.
            </p>
            <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-xs text-slate-400">
              Approved Educational Technology Academy. Sample development preview.
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About the Academy</Link></li>
              <li><Link to="/courses" className="hover:text-blue-400 transition-colors">Course Catalogue</Link></li>
              <li><Link to="/hackathons" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors flex items-center gap-1.5">National Hackathon 2026 <span className="text-[10px] bg-cyan-500/20 px-1.5 rounded">New</span></Link></li>
              <li><Link to="/approach" className="hover:text-blue-400 transition-colors">Learning Approach</Link></li>
              <li><Link to="/faqs" className="hover:text-blue-400 transition-colors">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          {/* Col 3: Programs */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Featured Programs</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/courses/full-stack-web-development" className="hover:text-blue-400 transition-colors">Full-Stack Web Development</Link></li>
              <li><Link to="/courses/cloud-computing-devops" className="hover:text-blue-400 transition-colors">Cloud & DevOps Engineering</Link></li>
              <li><Link to="/courses/data-science-ai" className="hover:text-blue-400 transition-colors">Data Science & AI</Link></li>
              <li><Link to="/courses/cybersecurity-ethical-hacking" className="hover:text-blue-400 transition-colors">Cybersecurity Defense</Link></li>
              <li><Link to="/courses/mobile-app-development" className="hover:text-blue-400 transition-colors">Mobile App Development</Link></li>
            </ul>
          </div>

          {/* Col 4: Admissions & Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Admissions & Support</h4>
            <p className="text-sm text-slate-400 mb-4">
              Have questions regarding course batches, syllabus, or registration?
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-4 py-2.5 rounded-lg transition-all mb-4"
            >
              Register Now <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <span>contact@actinura.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400" />
                <span>+91 92812 98537</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>Actinura Tech Campus, Innovation Hub</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Actinura Tech Academy. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-300">Terms & Conditions</Link>
            <Link to="/refund" className="hover:text-slate-300">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
