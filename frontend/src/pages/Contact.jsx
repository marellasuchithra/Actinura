import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Get in Touch</span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mt-1">Contact Actinura Tech Academy</h1>
          <p className="text-slate-600 text-sm mt-3">
            Reach out to our campus desk or submit a course registration for prompt guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Contact Details */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Campus Information</h2>
            
            <div className="space-y-5 text-sm text-slate-600">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-800">Campus Address</div>
                  <p className="text-xs text-slate-500 mt-0.5">Actinura Tech Campus, Innovation Hub, Tech City Corridor</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-800">Admissions Email</div>
                  <p className="text-xs text-slate-500 mt-0.5">contact@actinura.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-800">Phone Support</div>
                  <p className="text-xs text-slate-500 mt-0.5">+91 92812 98537 (Mon - Sat, 9 AM - 6 PM)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-800">Operating Hours</div>
                  <p className="text-xs text-slate-500 mt-0.5">Monday to Saturday: 9:00 AM – 7:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Registration Card */}
          <div className="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Direct Route</span>
              <h3 className="text-2xl font-bold text-white">Prefer to Register Directly?</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Use our dedicated registration portal to select your desired course track, preferred batch schedule, and receive instant acknowledgement.
              </p>
            </div>

            <div className="pt-8">
              <Link
                to="/register"
                className="w-full block text-center bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm py-3.5 rounded-xl shadow-lg transition-all"
              >
                Register Now
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
