import React, { useState } from 'react';
import {
  TrendingDown,
  Receipt,
  Landmark,
  Tv,
  Wrench,
  FolderLock,
  FileText,
  Users,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Star,
  Layers,
  Menu,
  X,
  Heart
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'expenses' | 'bills' | 'loans' | 'subscriptions' | 'maintenance'>('expenses');
  const [demoTheme, setDemoTheme] = useState<'navy' | 'royalblue' | 'violet' | 'dark'>('navy');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const handleCtaClick = () => {
    confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    const target = document.getElementById('demo-preview');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const getThemeBg = () => {
    switch (demoTheme) {
      case 'royalblue': return 'from-[#002366] via-[#1a4499] to-[#0a1b40]';
      case 'violet': return 'from-[#2e1065] via-[#4c1d95] to-[#1e0a45]';
      case 'dark': return 'from-[#0f172a] via-[#1e293b] to-[#020617]';
      default: return 'from-[#001F3F] via-[#08335e] to-[#001124]';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-amber-500 selection:text-white overflow-x-hidden">
      
      {/* 1. STICKY GLASS NAVBAR (PRIMARY BLUE & GOLD THEME) */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/90 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src="/homewallet-logo.png"
              alt="HomeWallet Logo"
              className="w-10 h-10 rounded-xl object-cover border-2 border-amber-400/80 shadow-md group-hover:scale-105 transition-transform"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl tracking-tight text-slate-900">
                  Home<span className="text-[#001F3F]">Wallet</span>
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                  GOLD
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Smart Family Finance & Home Tracker
              </p>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#features" className="hover:text-[#001F3F] transition-colors">Features</a>
            <a href="#demo-preview" className="hover:text-[#001F3F] transition-colors">Interactive Demo</a>
            <a href="#architecture" className="hover:text-[#001F3F] transition-colors">Architecture</a>
            <a href="#pricing" className="hover:text-[#001F3F] transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-[#001F3F] transition-colors">FAQ</a>
            <a 
              href="https://muralisoftware.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-slate-500 hover:text-amber-600 transition-colors font-medium"
            >
              <span>Developer</span>
              <ExternalLink size={13} />
            </a>
          </nav>

          {/* CTA Header Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="https://home-maintenance-amber.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-[#001F3F] hover:bg-amber-50/60 border border-slate-200 transition-all flex items-center gap-1.5"
            >
              <span>Launch Live Web App</span>
              <ExternalLink size={13} />
            </a>
            <a
              href="https://home-maintenance-amber.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#001F3F] via-[#08335e] to-[#002366] hover:from-[#08335e] hover:to-[#001F3F] shadow-md shadow-blue-950/20 active:scale-95 transition-all flex items-center gap-1.5 border border-amber-400/40"
            >
              {/* Google G SVG Icon */}
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              <span>Sign in with Google</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 border border-slate-200"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-700">Features</a>
            <a href="#demo-preview" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-700">Interactive Demo</a>
            <a href="#architecture" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-700">Architecture</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-700">Pricing</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-700">FAQ</a>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <a
                href="https://home-maintenance-amber.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl text-xs font-bold text-center text-white bg-[#001F3F] shadow-md flex items-center justify-center gap-2"
              >
                <span>Launch Web App (Google Auth)</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
        {/* Ambient background glows (Blue & Gold) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-blue-200/40 via-amber-100/40 to-yellow-200/30 blur-3xl -z-10 rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Trust & Google Auth Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50/80 border border-amber-200/80 text-amber-950 text-xs font-bold mb-6 shadow-sm flex-wrap justify-center">
            <span className="flex items-center gap-1.5 text-slate-800 font-semibold">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              Google Authentication Ready
            </span>
            <span>•</span>
            <span className="text-amber-800 font-bold">100% Free Complete Family Finance OS</span>
          </div>

          {/* Hero Headline (Blue to Gold Gradient) */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto">
            Take Absolute Control of Your <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#001F3F] via-[#003366] to-[#b88e2d] bg-clip-text text-transparent">
              Household Spending & Assets
            </span>
          </h1>

          {/* Hero Subtitle */}
          <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            HomeWallet effortlessly unites <strong>daily expense tracking</strong>, <strong>automated utility bill alerts</strong>, <strong>loan EMI debt payoff</strong>, <strong>recurring subscription audits</strong>, and <strong>home maintenance schedules</strong> in one executive dashboard.
          </p>

          {/* Hero Action Buttons with live link */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href="https://home-maintenance-amber.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[#001F3F] via-[#003366] to-[#001F3F] hover:from-[#003366] hover:to-[#001F3F] shadow-xl shadow-blue-950/25 active:scale-95 transition-all flex items-center justify-center gap-2 border border-amber-400/50"
            >
              <Zap size={18} className="text-amber-400" />
              <span>Open Live App (home-maintenance-amber.vercel.app) ↗</span>
            </a>

            <button
              onClick={handleCtaClick}
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl text-sm font-bold text-slate-800 bg-amber-50 hover:bg-amber-100 border border-amber-300/80 shadow-sm hover:shadow transition-all flex items-center justify-center gap-2"
            >
              <Layers size={18} className="text-amber-700" />
              <span>Explore Interactive Simulator</span>
            </button>
          </div>

          {/* Stats Bar */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
              <div className="text-2xl font-extrabold text-[#001F3F]">8 Modules</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">All-in-One Family Finance</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
              <div className="text-2xl font-extrabold text-amber-600">100% Client-Side</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">Zero Data Tracking & Private</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
              <div className="text-2xl font-extrabold text-[#003366]">5 Themes</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">Navy Gold, Royal Blue, Dark</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
              <div className="text-2xl font-extrabold text-amber-600">PDF & XLSX</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">1-Click Financial Reports</div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. INTERACTIVE LIVE PRODUCT DEMO PREVIEW (BLUE & GOLD) */}
      <section id="demo-preview" className="py-16 bg-slate-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-950/80 border border-amber-800/80 text-amber-300 text-xs font-bold mb-3">
              <Sparkles size={13} />
              <span>Interactive Interface Simulator</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
              Experience the HomeWallet Dashboard
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              Switch modules and theme styles below to test the live user experience.
            </p>
          </div>

          {/* Theme Switcher Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-800/80 p-3 rounded-2xl border border-slate-700/80 mb-6">
            <div className="flex items-center gap-2 overflow-x-auto">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-2">
                Simulate Module:
              </span>
              {(['expenses', 'bills', 'loans', 'subscriptions', 'maintenance'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
                    activeTab === tab
                      ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/60'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 pr-2">
              <span className="text-xs font-semibold text-slate-400">Palette:</span>
              <button onClick={() => setDemoTheme('navy')} className={`w-6 h-6 rounded-full bg-[#001F3F] border-2 ${demoTheme === 'navy' ? 'border-amber-400 scale-110' : 'border-transparent'}`} title="Navy Blue & Gold" />
              <button onClick={() => setDemoTheme('royalblue')} className={`w-6 h-6 rounded-full bg-[#002366] border-2 ${demoTheme === 'royalblue' ? 'border-amber-400 scale-110' : 'border-transparent'}`} title="Sapphire Royal" />
              <button onClick={() => setDemoTheme('violet')} className={`w-6 h-6 rounded-full bg-[#2e1065] border-2 ${demoTheme === 'violet' ? 'border-amber-400 scale-110' : 'border-transparent'}`} title="Imperial Violet" />
              <button onClick={() => setDemoTheme('dark')} className={`w-6 h-6 rounded-full bg-[#0f172a] border-2 ${demoTheme === 'dark' ? 'border-amber-400 scale-110' : 'border-transparent'}`} title="Onyx Dark" />
            </div>
          </div>

          {/* Interactive Screen Frame */}
          <div className="bg-slate-950 rounded-3xl border border-slate-700 shadow-2xl p-4 sm:p-6 overflow-hidden">
            
            {/* Top Bar of Simulated App */}
            <div className={`p-4 rounded-2xl bg-gradient-to-r ${getThemeBg()} border border-amber-400/30 flex items-center justify-between mb-6`}>
              <div className="flex items-center gap-3">
                <img
                  src="/homewallet-logo.png"
                  alt="Logo"
                  className="w-9 h-9 rounded-xl object-cover border border-amber-400/60"
                />
                <div>
                  <div className="font-bold text-sm text-white">HomeWallet Family Sanctuary</div>
                  <div className="text-[11px] text-amber-200/70">August 2026 Monthly Overview</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs bg-amber-400/20 text-amber-300 border border-amber-400/40 px-2.5 py-1 rounded-lg font-bold">
                  Surplus: +₹26,800
                </span>
              </div>
            </div>

            {/* Dynamic Content based on selected demo tab */}
            {activeTab === 'expenses' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <span className="text-xs text-slate-400">Monthly Budget</span>
                    <div className="text-xl font-bold text-white mt-1">₹65,000</div>
                  </div>
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <span className="text-xs text-slate-400">Spent Month-to-Date</span>
                    <div className="text-xl font-bold text-amber-400 mt-1">₹38,200 (58%)</div>
                  </div>
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <span className="text-xs text-slate-400">Available Savings</span>
                    <div className="text-xl font-bold text-emerald-400 mt-1">₹26,800</div>
                  </div>
                </div>

                <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden text-xs">
                  <div className="p-3 bg-slate-850 border-b border-slate-800 font-bold text-slate-400 flex justify-between">
                    <span>Recent Family Transactions</span>
                    <span className="text-amber-400 font-bold">Live Telemetry</span>
                  </div>
                  <div className="divide-y divide-slate-800">
                    {[
                      { title: 'Supermarket Groceries & Provisions', cat: 'Grocery', mode: 'UPI', amount: '₹8,450', date: 'Aug 25' },
                      { title: 'Family Weekend Dining', cat: 'Food', mode: 'Credit Card', amount: '₹2,340', date: 'Aug 24' },
                      { title: 'Vehicle Full Tank Petrol', cat: 'Fuel', mode: 'UPI', amount: '₹3,200', date: 'Aug 22' },
                    ].map((row, i) => (
                      <div key={i} className="p-3 flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-slate-200">{row.title}</div>
                          <div className="text-[11px] text-slate-500">{row.date} • {row.cat} • {row.mode}</div>
                        </div>
                        <div className="font-bold text-slate-100">{row.amount}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'bills' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-900 border border-amber-900/40">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-950 text-amber-300">⚡ Electricity</span>
                      <h4 className="font-bold text-sm text-white mt-1.5">State Electricity Board</h4>
                      <p className="text-slate-400 text-[11px] mt-0.5">Due: Sept 05, 2026</p>
                    </div>
                    <span className="text-sm font-extrabold text-amber-400">₹2,450</span>
                  </div>
                  <button className="w-full mt-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold">Mark Paid ✓</button>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-amber-900/40">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-950 text-blue-300">🌐 Internet</span>
                      <h4 className="font-bold text-sm text-white mt-1.5">Airtel Xstream Fiber 300 Mbps</h4>
                      <p className="text-slate-400 text-[11px] mt-0.5">Due: Sept 08, 2026</p>
                    </div>
                    <span className="text-sm font-extrabold text-amber-400">₹1,179</span>
                  </div>
                  <button className="w-full mt-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold">Mark Paid ✓</button>
                </div>
              </div>
            )}

            {activeTab === 'loans' && (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex justify-between font-bold text-slate-200">
                    <span>Dream Haven Home Loan (SBI)</span>
                    <span className="text-amber-400">EMI: ₹39,450/mo</span>
                  </div>
                  <div className="flex justify-between text-slate-400 text-[11px]">
                    <span>Cleared: ₹13,80,000 (31%)</span>
                    <span>Balance: ₹31,20,000</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-600 via-amber-500 to-amber-400 w-[31%] rounded-full" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'subscriptions' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {[
                  { name: 'Netflix 4K Ultra HD', price: '₹649/mo', renew: 'Sept 03' },
                  { name: 'Spotify Family Duo', price: '₹149/mo', renew: 'Sept 11' },
                  { name: 'Google One 2TB Cloud', price: '₹6,500/yr', renew: 'Dec 15' },
                ].map((s, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="font-bold text-slate-200">{s.name}</div>
                    <div className="text-amber-400 font-extrabold mt-1">{s.price}</div>
                    <div className="text-[10px] text-slate-500 mt-1">Renews: {s.renew}</div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'maintenance' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-950 text-blue-300">Air Conditioner</span>
                  <div className="font-bold text-slate-200 mt-1">Master Bedroom AC Foam Clean</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Due: Sept 10 • Est: ₹950</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-950 text-amber-300">Water Purifier</span>
                  <div className="font-bold text-slate-200 mt-1">RO Carbon Filter Replacement</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Due: Oct 01 • Est: ₹1,850</div>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* 4. EIGHT CORE MODULE SHOWCASE */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#001F3F] text-xs font-bold mb-3 border border-blue-200">
              <Layers size={13} className="text-amber-600" />
              <span>Modular Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
              8 Pillars of Modern Family Financial Control
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Engineered to eliminate financial blindspots, prevent late bill penalties, and accelerate household savings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-amber-500/50 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#001F3F] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingDown size={24} className="text-[#001F3F]" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">1. Expense Ledger</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Log daily groceries, fuel, dining, and medical bills with payment modes (UPI, Cards, Cash) and category search filters.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-amber-500/50 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Receipt size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">2. Bill Reminders</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automated alerts for Electricity, Wi-Fi, Piped Gas, Water Tax, and Health Insurance with 1-click paid settlement.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-amber-500/50 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#001F3F] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Landmark size={24} className="text-[#001F3F]" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">3. Loans & EMI Tracker</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Visual debt payoff amortization bars, interest calculations, and payment logs across Home, Car, and Personal loans.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-amber-500/50 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Tv size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">4. Subscriptions Hub</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Audit monthly burn rate across Netflix, Spotify, Cloud storage, and AI tools with instant Pause/Resume toggles.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-amber-500/50 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#001F3F] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Wrench size={24} className="text-[#001F3F]" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">5. Home Maintenance</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Periodic schedule reminders for AC foam cleaning, RO water filter changes, vehicle tune-ups, and technician contacts.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-amber-500/50 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FolderLock size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">6. Document Vault</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Store policy numbers, sale deed references, vehicle RC/PUC renewal dates, and bank deposit safety notes.
              </p>
            </div>

            {/* Feature 7 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-amber-500/50 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#001F3F] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileText size={24} className="text-[#001F3F]" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">7. Sticky Notes & Memos</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pin color-coded checklists, emergency plumber numbers, and home renovation ideas with multi-tag filtering.
              </p>
            </div>

            {/* Feature 8 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-amber-500/50 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">8. Joint Family Pool</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Aggregate shared household income contributions across spouses and family members with proportional share charts.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5. TECHNICAL ARCHITECTURE & SECURITY */}
      <section id="architecture" className="py-20 bg-slate-50 border-y border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#001F3F] text-xs font-bold mb-3 border border-blue-200">
                <ShieldCheck size={14} className="text-amber-600" />
                <span>Zero-Knowledge Privacy</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
                Executive Security with Client-Side Speed
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed">
                Unlike traditional banking apps that harvest confidential financial behaviors, HomeWallet runs 100% on your device with local client-side persistence and optional Google Auth.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { title: 'Offline-First Storage Engine', desc: 'All records persist inside your browser without external server leakage.' },
                  { title: 'Vector PDF & Excel Reports', desc: 'Generate high-DPI statements and multi-tab spreadsheets with a single tap.' },
                  { title: 'Modern React 18 & TypeScript', desc: 'Crafted with zero bloatware for lightning-fast 60 FPS responsive interactions.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="p-1 rounded-lg bg-amber-100 text-amber-800 mt-1 h-fit">
                      <CheckCircle2 size={16} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Card */}
            <div className="bg-[#001F3F] text-white p-8 rounded-3xl border border-amber-400/30 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
                  <span>● system.status</span>
                  <span className="text-slate-400">|</span>
                  <span>v2.4.0-stable</span>
                </div>
                <span className="text-[10px] bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded font-bold">CLIENT-SIDE</span>
              </div>

              <div className="space-y-3 font-mono text-xs text-slate-200">
                <div className="p-3 rounded-xl bg-white/10 flex justify-between">
                  <span className="text-slate-300">Frontend Core:</span>
                  <span className="text-amber-300 font-bold">React 18 + TypeScript + Vite</span>
                </div>
                <div className="p-3 rounded-xl bg-white/10 flex justify-between">
                  <span className="text-slate-300">Design System:</span>
                  <span className="text-amber-200 font-bold">Primary Blue & Gold Palette</span>
                </div>
                <div className="p-3 rounded-xl bg-white/10 flex justify-between">
                  <span className="text-slate-300">Export Pipeline:</span>
                  <span className="text-amber-300 font-bold">jsPDF + AutoTable + SheetJS</span>
                </div>
                <div className="p-3 rounded-xl bg-white/10 flex justify-between">
                  <span className="text-slate-300">Authentication:</span>
                  <span className="text-emerald-300 font-bold">Google Auth Supabase Ready</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. 100% FREE FOREVER SECTION (BLUE & GOLD) */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold mb-3 border border-amber-200">
              <Star size={13} className="text-amber-600 fill-amber-600" />
              <span>100% Free Forever</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
              Zero Subscription Fees. Complete Freedom.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              HomeWallet is fully free and open for every family. No hidden charges, no locked features, and zero advertisements.
            </p>
          </div>

          <div className="max-w-xl mx-auto">
            {/* Free Forever Plan Card */}
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#001F3F] via-[#002b57] to-[#0a1f3d] text-white border-2 border-amber-400 shadow-2xl relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-amber-400 text-slate-950 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                UNLIMITED ACCESS
              </div>

              <div>
                <div className="text-sm font-bold text-amber-300 uppercase tracking-wider">Community Edition</div>
                <div className="text-4xl sm:text-5xl font-extrabold text-white mt-3">
                  ₹0 <span className="text-sm font-normal text-slate-300">/ Free Forever</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 mt-2">
                  All 8 modules included with unlimited offline records, PDF statements, and theme personalization.
                </p>

                <div className="mt-8 space-y-3.5 text-xs sm:text-sm text-slate-100">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-amber-400 flex-shrink-0" />
                    <span><strong>All 8 Modules</strong> (Expenses, Bills, Loans, Subscriptions, Maintenance, Notes, Vault, Family)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-amber-400 flex-shrink-0" />
                    <span><strong>Google Authentication & Local Storage</strong> (Safe & Private)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-amber-400 flex-shrink-0" />
                    <span><strong>Instant PDF & Excel Exports</strong> for tax audits & records</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-amber-400 flex-shrink-0" />
                    <span><strong>Executive Navy Blue & Gold Theme</strong></span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-amber-400 flex-shrink-0" />
                    <span><strong>Instant Web Access</strong> (home-maintenance-amber.vercel.app)</span>
                  </div>
                </div>
              </div>

              <a
                href="https://home-maintenance-amber.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-8 py-3.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Zap size={16} />
                <span>Launch HomeWallet Now (Free) ↗</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="py-20 bg-slate-50 border-t border-slate-200/90">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Everything you need to know about HomeWallet's features and security.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { q: 'Is my financial data stored on an external server?', a: 'No. HomeWallet uses 100% client-side local browser storage by default. None of your expenses, loan records, or bank details are ever transmitted to any third party.' },
              { q: 'Can I export my data for tax filing or accountant audits?', a: 'Yes! HomeWallet includes instant export capabilities for both formatted Vector PDF statements and multi-worksheet Excel (.xlsx) files.' },
              { q: 'How does the Loan EMI payoff tracker work?', a: 'You enter your principal, tenure, and monthly EMI amount. As you record each payment, HomeWallet amortizes your debt and visually reflects your remaining balance on a percentage progress bar.' },
              { q: 'Can I log in using Google Authentication?', a: 'Yes! The live web app at home-maintenance-amber.vercel.app supports quick, secure 1-click Google Sign-In.' },
            ].map((faq, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm cursor-pointer"
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
              >
                <div className="flex items-center justify-between font-bold text-sm text-slate-900">
                  <span>{faq.q}</span>
                  <span className="text-amber-600 font-extrabold">{activeFaq === idx ? '−' : '+'}</span>
                </div>
                {activeFaq === idx && (
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. CREATOR & ARCHITECT SHOWCASE */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-[#001F3F] to-slate-950 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-left border border-amber-400/40">
            <div>
              <span className="text-[10px] font-bold tracking-widest uppercase text-amber-400">
                Architected & Engineered by
              </span>
              <h3 className="text-2xl font-display font-extrabold text-white mt-1">
                Murali Palanisamy
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-md">
                Software Engineer specializing in modern React, TypeScript, Next.js, and offline-first client-side web architectures.
              </p>
            </div>

            <a
              href="https://muralisoftware.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 shadow-md flex items-center gap-1.5 whitespace-nowrap transition-all"
            >
              <span>Visit Developer Portfolio</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* 9. FINAL CALL TO ACTION (BLUE & GOLD) */}
      <section className="py-20 bg-gradient-to-tr from-[#001F3F] via-[#002b57] to-slate-950 text-white text-center relative overflow-hidden border-t border-amber-400/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
            Ready for Effortless Family Financial Clarity?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-xl mx-auto">
            Join smart families who have simplified their household budgeting with HomeWallet today.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://home-maintenance-amber.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-2xl text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-300 hover:from-amber-300 hover:to-yellow-200 shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Launch Live Web App (Google Sign-In) ↗</span>
            </a>

            <button
              onClick={handleCtaClick}
              className="px-7 py-3.5 rounded-2xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-amber-400/40 active:scale-95 transition-all"
            >
              Simulate Features Above
            </button>
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-10 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/homewallet-logo.png"
              alt="HomeWallet Logo"
              className="w-7 h-7 rounded-lg object-cover border border-amber-400/50"
            />
            <span className="font-bold text-slate-200">HomeWallet Platform</span>
            <span>• © 2026 muralisoftware. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-1">
            Crafted with <Heart size={12} className="text-amber-400 fill-amber-400" /> for smart family budgeting.
          </div>
        </div>
      </footer>

    </div>
  );
}
