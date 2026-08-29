import React, { useState } from 'react';
import {
  Settings,
  Palette,
  CheckCircle2,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { useFinance } from '../FinanceContext';
import type { Theme } from '../types';
import confetti from 'canvas-confetti';

export const SettingsView: React.FC = () => {
  const { theme, setTheme, monthlyBudget, setMonthlyBudget, resetToDefaults } = useFinance();
  
  const [budgetVal, setBudgetVal] = useState(monthlyBudget.toString());
  const [isSaved, setIsSaved] = useState(false);

  const themes: { id: Theme; name: string; desc: string; preview: string }[] = [
    { id: 'default', name: 'Dark Green (Emerald Heritage)', desc: 'Natural forest greens with warm gold accents', preview: '#023020' },
    { id: 'darkblue', name: 'Dark Blue (Midnight Executive)', desc: 'Deep navy tones tailored for financial focus', preview: '#001F3F' },
    { id: 'violet', name: 'Violet (Imperial Amethyst)', desc: 'Regal violet gradients with gold contrast', preview: '#2e1065' },
    { id: 'royalblue', name: 'Royal Blue (Sapphire Modern)', desc: 'Vibrant cobalt blue for modern fintech look', preview: '#002366' },
    { id: 'dark', name: 'Onyx Dark (Night Sanctuary)', desc: 'High-contrast true dark mode for OLED screens', preview: '#0f172a' },
  ];

  const handleSaveBudget = (e: React.FormEvent) => {
    e.preventDefault();
    setMonthlyBudget(Number(budgetVal) || 65000);
    setIsSaved(true);
    confetti({ particleCount: 30, spread: 50 });
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleResetData = () => {
    if (window.confirm('Reset all expenses, bills, loans and records to default demo data?')) {
      resetToDefaults();
      alert('HomeWallet records have been reset to factory defaults.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="p-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            <Settings size={18} />
          </span>
          <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
            System Preferences & Theming
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Customize executive color themes, adjust monthly spending ceilings, and view developer credits.
        </p>
      </div>

      {/* 1. Theme Selection */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Palette size={18} className="text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Color Palette & Executive Themes
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {themes.map(t => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                theme === t.id
                  ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/30 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-5 h-5 rounded-full border border-black/10 shadow-sm" style={{ backgroundColor: t.preview }} />
                  {theme === t.id && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                      Active
                    </span>
                  )}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {t.name}
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  {t.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Monthly Budget Setting */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Household Budget Ceiling
        </h2>
        <p className="text-xs text-slate-500">
          Set your baseline monthly spending limit. HomeWallet compares all logged transactions against this target.
        </p>

        <form onSubmit={handleSaveBudget} className="flex items-center gap-3 max-w-md">
          <div className="relative flex-1">
            <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-xs">₹</span>
            <input
              type="number"
              value={budgetVal}
              onChange={e => setBudgetVal(e.target.value)}
              className="w-full pl-7 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              required
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm"
          >
            Save Target
          </button>

          {isSaved && (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 size={14} /> Saved!
            </span>
          )}
        </form>
      </div>

      {/* 3. Developer & Identity Card */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold tracking-widest uppercase text-emerald-400">
              Architect & Full Stack Developer
            </span>
            <h2 className="text-xl font-display font-extrabold mt-1 text-white">
              Murali Palanisamy
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-md">
              Software Engineer specializing in scalable React, TypeScript, Next.js, and offline-first client-side web architectures.
            </p>
          </div>

          <a
            href="https://muralisoftware.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-900 bg-emerald-400 hover:bg-emerald-300 shadow-md transition-all whitespace-nowrap"
          >
            <span>Visit Developer Portfolio</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {/* 4. Factory Reset Zone */}
      <div className="bg-rose-50/60 dark:bg-rose-950/20 p-6 rounded-2xl border border-rose-200/60 dark:border-rose-900/40 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200">
            Factory Reset Data
          </h3>
          <p className="text-xs text-rose-600/80 dark:text-rose-400 mt-0.5">
            Reset all your current transactions, loans, and bills to default mock records.
          </p>
        </div>

        <button
          onClick={handleResetData}
          className="px-3.5 py-2 rounded-xl text-xs font-bold text-rose-700 bg-rose-100 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-300 transition-colors"
        >
          Reset to Defaults
        </button>
      </div>

    </div>
  );
};
