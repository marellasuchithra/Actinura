import React from 'react';
import { Link } from 'react-router-dom';
import {
  Trophy,
  Calendar,
  Clock,
  MapPin,
  Cpu,
  Layers,
  Shield,
  Zap,
  ArrowRight,
  CheckCircle2,
  Users,
  Award,
  Sparkles
} from 'lucide-react';

const TRACKS = [
  {
    id: 'gen-ai',
    name: 'Generative AI & Autonomous Agents',
    icon: Sparkles,
    color: 'from-blue-600 to-indigo-600',
    border: 'border-blue-500/30',
    description: 'Build production-grade AI agents, LLM tool-calling systems, multimodal apps, or autonomous workflows that solve real problems.'
  },
  {
    id: 'fullstack-cloud',
    name: 'Full-Stack Web & Cloud Infrastructure',
    icon: Layers,
    color: 'from-cyan-600 to-blue-600',
    border: 'border-cyan-500/30',
    description: 'Design resilient distributed web platforms, high-throughput microservices, or zero-downtime automated deployment pipelines.'
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity & Zero-Trust Defense',
    icon: Shield,
    color: 'from-emerald-600 to-teal-600',
    border: 'border-emerald-500/30',
    description: 'Develop intelligent threat modeling tools, real-time intrusion monitoring, or decentralized privacy-first security mechanisms.'
  },
  {
    id: 'iot-smart',
    name: 'Smart Systems & Edge Computing',
    icon: Cpu,
    color: 'from-amber-600 to-orange-600',
    border: 'border-amber-500/30',
    description: 'Connect edge sensors, real-time telemetry analytics, smart city automation, or intelligent embedded hardware solutions.'
  }
];

const SCHEDULE = [
  { step: '01', title: 'Registration Phase', date: 'Open Now until March 15, 2026', desc: 'Register as a Solo developer or a Team (up to 4 members).' },
  { step: '02', title: 'Problem Statements Released', date: 'March 18, 2026', desc: 'Official challenges and evaluation rubrics published on portal.' },
  { step: '03', title: '48-Hour Hackathon Kickoff', date: 'March 20, 2026 - 10:00 AM', desc: 'Opening keynote, mentor breakout sessions, and sprint begins.' },
  { step: '04', title: 'Mid-Point Review', date: 'March 21, 2026 - 4:00 PM', desc: 'Check-in with industry mentors from top tech companies.' },
  { step: '05', title: 'Code Freeze & Demos', date: 'March 22, 2026 - 10:00 AM', desc: 'Submit working prototype, GitHub repository, and video pitch.' },
  { step: '06', title: 'Grand Awards Ceremony', date: 'March 22, 2026 - 4:00 PM', desc: 'Winner announcements, prize distribution, and job interview fast-tracks.' }
];

export default function Hackathon() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-28 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/40 via-slate-950/90 to-slate-950 pointer-events-none" />
        <div className="absolute -top-40 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-blue-400" />
              Actinura National Hackathon 2026
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Build The Future of <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent">Engineering & AI</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              India's premier 48-hour student & developer innovation sprint. Turn your boldest ideas into working software prototypes, compete for ₹5 Lakhs in cash, and secure direct technical job offers.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-300 pt-2">
              <span className="flex items-center gap-1.5 bg-slate-900/90 px-3.5 py-1.5 rounded-lg border border-slate-800">
                <Calendar className="w-4 h-4 text-blue-400" /> March 20 – 22, 2026
              </span>
              <span className="flex items-center gap-1.5 bg-slate-900/90 px-3.5 py-1.5 rounded-lg border border-slate-800">
                <Clock className="w-4 h-4 text-cyan-400" /> 48 Hours Continuous
              </span>
              <span className="flex items-center gap-1.5 bg-slate-900/90 px-3.5 py-1.5 rounded-lg border border-slate-800">
                <MapPin className="w-4 h-4 text-emerald-400" /> Hybrid (Online + Campus)
              </span>
              <span className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-3.5 py-1.5 rounded-lg border border-emerald-500/30 font-bold">
                ₹0 Entry Fee (Free)
              </span>
            </div>

            {/* Big CTA */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/hackathons/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-base px-8 py-4 rounded-xl shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Register Now for Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#tracks"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-sm px-6 py-4 rounded-xl border border-slate-800 transition-colors"
              >
                Explore Tracks & Prizes
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Prize Pool Highlights */}
      <section className="py-16 bg-slate-900/70 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-8 rounded-2xl bg-gradient-to-b from-amber-500/10 to-slate-900 border border-amber-500/30 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 mx-auto flex items-center justify-center text-2xl font-bold">
                🥇
              </div>
              <h3 className="text-xl font-bold text-amber-300">1st Grand Prize</h3>
              <div className="text-4xl font-extrabold text-white">₹2,50,000</div>
              <p className="text-xs text-slate-400">Cash Award + Direct Angel / Corporate Seed Incubation & Job Offers</p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-400/10 to-slate-900 border border-slate-400/30 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-400/20 text-slate-300 mx-auto flex items-center justify-center text-2xl font-bold">
                🥈
              </div>
              <h3 className="text-xl font-bold text-slate-200">2nd Runner Up</h3>
              <div className="text-4xl font-extrabold text-white">₹1,50,000</div>
              <p className="text-xs text-slate-400">Cash Award + Industry Mentorship & Sponsored Cloud Credits</p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-b from-amber-700/10 to-slate-900 border border-amber-700/30 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-amber-700/20 text-amber-500 mx-auto flex items-center justify-center text-2xl font-bold">
                🥉
              </div>
              <h3 className="text-xl font-bold text-amber-400">3rd Runner Up</h3>
              <div className="text-4xl font-extrabold text-white">₹1,00,000</div>
              <p className="text-xs text-slate-400">Cash Award + Full Tuition Scholarships & Tech Swag Packs</p>
            </div>

          </div>
        </div>
      </section>

      {/* Tracks & Themes */}
      <section id="tracks" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Challenge Arenas</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Hackathon Themes & Domains
          </h2>
          <p className="text-sm text-slate-400">
            Select the domain that aligns best with your technical passions and problem-solving goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TRACKS.map((t) => {
            const Icon = t.icon;
            return (
              <div
                key={t.id}
                className={`p-8 rounded-2xl bg-slate-900 border ${t.border} shadow-lg hover:border-blue-400 transition-all flex flex-col justify-between`}
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{t.name}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{t.description}</p>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-blue-400">Track Cash Prize + Sponsor Awards</span>
                  <Link
                    to={`/hackathons/register?track=${encodeURIComponent(t.name)}`}
                    className="text-xs font-bold text-white hover:text-blue-400 inline-flex items-center gap-1"
                  >
                    Select Track <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Schedule / Timeline */}
      <section className="py-20 bg-slate-900/40 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Event RoadMap</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              48 Hours Timeline
            </h2>
          </div>

          <div className="space-y-4">
            {SCHEDULE.map((s, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 font-mono font-bold text-sm flex items-center justify-center shrink-0">
                    {s.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">{s.title}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{s.desc}</p>
                  </div>
                </div>
                <div className="text-xs font-semibold text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-3 py-1 rounded-md shrink-0 sm:text-right">
                  {s.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 border-t border-slate-800 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="p-12 rounded-3xl bg-gradient-to-r from-blue-900/60 via-slate-900 to-cyan-950/60 border border-blue-500/30 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Ready to Showcase Your Engineering Skills?
            </h2>
            <p className="text-slate-300 text-sm max-w-xl mx-auto">
              Registrations are free and open to all university students, recent graduates, and aspiring software engineers.
            </p>
            <div className="pt-2">
              <Link
                to="/hackathons/register"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base px-8 py-4 rounded-xl shadow-xl shadow-blue-600/40 transition-all hover:scale-105"
              >
                Register Now — Instant Confirmation
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <p className="text-[11px] text-slate-400">
              Upon registering, instant confirmation will be sent to your email and the Actinura Organizing Committee.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
