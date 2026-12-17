import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Award, Activity, Heart, Users, Calendar, ArrowUpRight } from 'lucide-react';
import { Button } from '../components/Button';

export default function Landing() {
  return (
    <div className="bg-[#fdfdff] min-h-screen flex flex-col text-slate-800">
      {/* Navbar */}
      <header className="h-16 px-6 md:px-12 border-b border-slate-100/80 bg-white/70 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white font-black text-lg">
            R
          </div>
          <span className="font-extrabold text-slate-900 text-lg">Refrain</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">
            Sign In
          </Link>
          <Link to="/signup">
            <Button size="sm" className="rounded-xl">Start Your Journey</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6 text-left">
          <span className="px-3.5 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 font-bold text-xs max-w-max uppercase tracking-wider select-none animate-fade-in-up">
            🌱 Every day is a new beginning.
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight animate-fade-in-up">
            Your recovery journey, <br />
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">one day at a time.</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg leading-relaxed max-w-xl animate-fade-in-up">
            Refrain helps you track your wellness habits, log behavioral assessments, monitor craving and stress patterns, and securely connect with support systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center mt-2 animate-fade-in-up">
            <Link to="/signup">
              <Button size="lg" className="rounded-xl w-full sm:w-auto flex items-center justify-center gap-2">
                Start Your Journey
                <ArrowRight size={16} />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="rounded-xl w-full sm:w-auto">
                Sign In to Account
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero Vector Graphics */}
        <div className="lg:col-span-6 flex justify-center animate-scale-in">
          <div className="relative w-full max-w-md md:max-w-lg aspect-square bg-gradient-to-tr from-violet-100/50 to-indigo-100/60 rounded-3xl p-6 border border-slate-100 glow-indigo flex items-center justify-center select-none">
            {/* Dashboard Mockup Representation */}
            <div className="w-full bg-white border border-slate-100 shadow-xl rounded-2xl p-4 flex flex-col gap-3 relative transform hover:rotate-1 transition-transform duration-300">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <span className="text-[10px] font-bold text-slate-400">REFRAIN DASHBOARD</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="border border-slate-100 bg-slate-50 rounded-xl p-2.5 flex flex-col gap-1">
                  <span className="text-[8px] font-semibold text-slate-400 uppercase">Streak</span>
                  <span className="text-base font-extrabold text-slate-800">28 Days</span>
                </div>
                <div className="border border-slate-100 bg-slate-50 rounded-xl p-2.5 flex flex-col gap-1">
                  <span className="text-[8px] font-semibold text-slate-400 uppercase">Recovery</span>
                  <span className="text-base font-extrabold text-indigo-600">82/100</span>
                </div>
                <div className="border border-slate-100 bg-slate-50 rounded-xl p-2.5 flex flex-col gap-1">
                  <span className="text-[8px] font-semibold text-slate-400 uppercase">Status</span>
                  <span className="text-[10px] font-bold text-emerald-600 mt-0.5">Doing Well</span>
                </div>
              </div>
              {/* Fake Graph */}
              <div className="h-28 border border-slate-100 rounded-xl p-3 flex flex-col justify-between">
                <span className="text-[9px] font-bold text-slate-400 uppercase">Progress Graph</span>
                <svg viewBox="0 0 100 30" className="w-full h-16">
                  <path
                    d="M0,25 C10,23 20,28 30,18 C40,12 50,15 60,8 C70,12 80,4 90,6 C100,2 100,2 100,2"
                    fill="none"
                    stroke="#4f46e5"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0,25 C10,23 20,28 30,18 C40,12 50,15 60,8 C70,12 80,4 90,6 C100,2 L100,30 L0,30 Z"
                    fill="url(#grad)"
                    className="opacity-10"
                  />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#4f46e5" />
                      <stop offset="100%" stopColor="#ffffff" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="px-6 py-20 bg-slate-50/50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto w-full text-center flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Designed to nurture long-term wellness.
            </h3>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Refrain integrates research-backed recovery tools into a clean, intuitive personal hub.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col gap-3 hover:scale-[1.01] transition-transform duration-300">
              <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                <Activity size={18} />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Assessments</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Log cravings, mood, stress, and sleep levels. Review logs via automated feedback metrics.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col gap-3 hover:scale-[1.01] transition-transform duration-300">
              <div className="w-9 h-9 bg-violet-50 text-violet-600 rounded-xl flex items-center justify-center">
                <Award size={18} />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Goal Setting</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Set and update actionable goals with custom metrics, reminders, and completeness audits.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col gap-3 hover:scale-[1.01] transition-transform duration-300">
              <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                <Heart size={18} />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Private Journaling</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Write private logs, select emotion anchors, tag key milestones, and review history on a calendar.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col gap-3 hover:scale-[1.01] transition-transform duration-300">
              <div className="w-9 h-9 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                <Users size={18} />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Support Connections</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Chat securely with designated professionals or recovery buddies, and share insights in circles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section className="px-6 py-20 max-w-7xl mx-auto w-full text-center flex flex-col gap-12">
        <div className="flex flex-col gap-3 max-w-2xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">How Refrain Works</h3>
          <p className="text-slate-500 text-sm leading-relaxed">Three simple steps to establish mindfulness and monitor patterns.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto w-full relative">
          <div className="flex flex-col gap-3 relative">
            <span className="text-5xl font-black text-indigo-100 select-none">01</span>
            <h4 className="font-bold text-slate-900 text-base">Check in daily</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Complete brief daily questionnaires covering craving triggers, stress, mood, and sleep indicators.
            </p>
          </div>
          <div className="flex flex-col gap-3 relative">
            <span className="text-5xl font-black text-indigo-100 select-none">02</span>
            <h4 className="font-bold text-slate-900 text-base">Analyze trends</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Watch recovery metrics evolve over weeks. Identify triggers, correlations, and peak wellness times.
            </p>
          </div>
          <div className="flex flex-col gap-3 relative">
            <span className="text-5xl font-black text-indigo-100 select-none">03</span>
            <h4 className="font-bold text-slate-900 text-base">Anchor habits</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Complete custom goals, maintain reflection journals, and stay accountable with sponsors.
            </p>
          </div>
        </div>
      </section>

      {/* Secure & Private section */}
      <section className="px-6 py-16 bg-indigo-950 text-white select-none">
        <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-4 text-left">
            <div className="w-10 h-10 bg-indigo-900 text-indigo-300 rounded-xl flex items-center justify-center">
              <Shield size={20} />
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">Private & Confidential</h3>
            <p className="text-indigo-200 text-xs md:text-sm leading-relaxed">
              Your recovery data belongs entirely to you. Refrain is architected with HIPAA-compliant security standards in mind, keeping your logs, journals, and chats private and protected.
            </p>
          </div>
          <div className="flex justify-center border border-indigo-900 bg-indigo-900/20 p-8 rounded-2xl">
            <div className="flex flex-col gap-2 w-full max-w-xs text-xs font-semibold text-indigo-200">
              <div className="flex items-center justify-between border-b border-indigo-900 pb-2">
                <span>Encryption</span>
                <span className="text-indigo-400 font-bold">AES-256</span>
              </div>
              <div className="flex items-center justify-between border-b border-indigo-900 pb-2">
                <span>Compliance</span>
                <span className="text-indigo-400 font-bold">HIPAA Compliant</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Data Ownership</span>
                <span className="text-indigo-400 font-bold">100% User Owned</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-20 max-w-7xl mx-auto w-full text-center flex flex-col gap-12">
        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Supporting Real Progress</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left max-w-5xl mx-auto">
          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col justify-between gap-4">
            <p className="text-xs text-slate-500 italic leading-relaxed">
              "Refrain gave me the structure I needed in my first month. Recording my craving triggers daily helped me realize that they occurred mostly at the same time. Knowing that, I was able to plan ahead."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-700">M</div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-800">Marcus T.</span>
                <span className="text-[9px] text-slate-400 font-semibold uppercase">6 Months Recovery</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col justify-between gap-4">
            <p className="text-xs text-slate-500 italic leading-relaxed">
              "As a therapist, I find the assessment trends incredibly useful. Patients can securely export their charts, allowing us to review emotional metrics and sleep correlations during our meetings."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center text-xs font-bold text-violet-700">S</div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-800">Dr. Sarah J.</span>
                <span className="text-[9px] text-slate-400 font-semibold uppercase">Licensed Therapist</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col justify-between gap-4 md:col-span-2 lg:col-span-1">
            <p className="text-xs text-slate-500 italic leading-relaxed">
              "The community feed is a safe place to share milestones. Toggling off old social apps and tuning into Refrain was the best swap I made. The daily gratitude prompts keep me grounded."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-700">R</div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-800">Rose W.</span>
                <span className="text-[9px] text-slate-400 font-semibold uppercase">1 Year Recovery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-3xl mx-auto w-full text-center flex flex-col gap-6 items-center">
          <h3 className="text-3xl font-black text-slate-900 tracking-tight">Ready to begin your journey?</h3>
          <p className="text-slate-500 text-sm max-w-lg leading-relaxed">
            Create your confidential account today and join thousands of individuals tracking their progress, celebrating milestones, and supporting one another.
          </p>
          <Link to="/signup" className="w-full sm:w-auto">
            <Button size="lg" className="rounded-xl w-full sm:w-auto">Start Your Journey Now</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-12 px-6 bg-white text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5 text-slate-800 select-none">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-sm">
              R
            </div>
            <span className="font-extrabold text-sm">Refrain</span>
          </div>
          <div className="flex items-center gap-6 font-medium">
            <a href="#privacy" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-600 transition-colors">Terms of Service</a>
            <a href="#support" className="hover:text-slate-600 transition-colors">Contact Support</a>
          </div>
          <p className="text-slate-400">&copy; {new Date().getFullYear()} Refrain Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
