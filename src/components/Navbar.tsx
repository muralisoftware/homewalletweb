import React, { useState } from 'react';
import {
  TrendingDown,
  Receipt,
  Landmark,
  Tv,
  Wrench,
  FileText,
  FolderLock,
  Users,
  PieChart as PieChartIcon,
  Settings,
  ShieldCheck,
  Moon,
  Sun,
  Palette,
  Bell,
  Search,
  ExternalLink,
  PlusCircle,
  Menu,
  X,
  Sparkles,
  Wallet
} from 'lucide-react';
import { useFinance } from '../FinanceContext';
import type { Theme, BillItem, MaintenanceTask } from '../types';

export type NavTab = 
  | 'dashboard'
  | 'expenses'
  | 'bills'
  | 'loans'
  | 'subscriptions'
  | 'maintenance'
  | 'notes'
  | 'documents'
  | 'family'
  | 'settings';

interface NavbarProps {
  currentTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onOpenQuickAdd: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, onTabChange, onOpenQuickAdd }) => {
  const { theme, setTheme, bills, maintenanceTasks } = useFinance();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Pending counts
  const unpaidBillsCount = bills.filter(b => !b.is_paid).length;
  const pendingMaintCount = maintenanceTasks.filter(m => !m.is_completed).length;

  const themesList: { id: Theme; name: string; color: string }[] = [
    { id: 'default', name: 'Emerald Forest', color: '#023020' },
    { id: 'darkblue', name: 'Midnight Navy', color: '#001F3F' },
    { id: 'violet', name: 'Imperial Violet', color: '#2e1065' },
    { id: 'royalblue', name: 'Sapphire Royal', color: '#002366' },
    { id: 'dark', name: 'Onyx Dark', color: '#0f172a' },
  ];

  const navItems: { id: NavTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <PieChartIcon size={18} /> },
    { id: 'expenses', label: 'Expenses', icon: <TrendingDown size={18} /> },
    { id: 'bills', label: 'Bills', icon: <Receipt size={18} />, badge: unpaidBillsCount },
    { id: 'loans', label: 'Loans & EMI', icon: <Landmark size={18} /> },
    { id: 'subscriptions', label: 'Subscriptions', icon: <Tv size={18} /> },
    { id: 'maintenance', label: 'Maintenance', icon: <Wrench size={18} />, badge: pendingMaintCount },
    { id: 'notes', label: 'Quick Notes', icon: <FileText size={18} /> },
    { id: 'documents', label: 'Documents', icon: <FolderLock size={18} /> },
    { id: 'family', label: 'Family Wallet', icon: <Users size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div 
            onClick={() => onTabChange('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-amber-400 p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[10px] flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <Wallet size={22} className="stroke-[2.2]" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                  Home<span className="text-emerald-600 dark:text-emerald-400">Wallet</span>
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-300/40">
                  PRO
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                Smart Family Finance & Home Tracker
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`relative flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  currentTab === item.id
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 ? (
                  <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-rose-500 text-white">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            ))}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2.5">
            
            {/* Quick Add Expense Action */}
            <button
              onClick={onOpenQuickAdd}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md shadow-emerald-600/20 active:scale-95 transition-all"
            >
              <PlusCircle size={15} />
              <span>Record Expense</span>
            </button>

            {/* Theme Selector Palette Dropdown */}
            <div className="relative group">
              <button 
                title="Change Theme Palette"
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700"
              >
                <Palette size={17} />
              </button>

              <div className="absolute right-0 mt-2 w-48 py-2 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Select Theme Palette
                </div>
                {themesList.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-left transition-colors ${
                      theme === t.id
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full border border-black/10" style={{ backgroundColor: t.color }}></span>
                      {t.name}
                    </span>
                    {theme === t.id && <span className="text-emerald-600 dark:text-emerald-400">✓</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Creator Portfolio Link */}
            <a
              href="https://muralisoftware.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700 transition-all"
              title="Architected by Murali Palanisamy"
            >
              <span>Murali Software</span>
              <ExternalLink size={12} className="opacity-60" />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-1">
          <div className="grid grid-cols-2 gap-1 mb-3">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                  currentTab === item.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
                {item.badge !== undefined && item.badge > 0 ? (
                  <span className={`ml-auto px-1.5 py-0.2 rounded-full text-[10px] font-bold ${currentTab === item.id ? 'bg-white text-emerald-700' : 'bg-rose-500 text-white'}`}>
                    {item.badge}
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <button
              onClick={() => {
                onOpenQuickAdd();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 shadow-md"
            >
              <PlusCircle size={16} /> Record New Expense
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
