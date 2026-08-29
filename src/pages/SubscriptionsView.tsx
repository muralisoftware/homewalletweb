import React, { useState } from 'react';
import {
  Tv,
  Plus,
  Trash2,
  Calendar,
  Sparkles,
  PauseCircle,
  PlayCircle,
  Music,
  Cloud,
  BookOpen,
  Dumbbell,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useFinance } from '../FinanceContext';
import type { SubscriptionItem } from '../types';

export const SubscriptionsView: React.FC = () => {
  const { subscriptions, addSubscription, toggleSubscriptionActive, deleteSubscription } = useFinance();
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SubscriptionItem['category']>('Entertainment');
  const [amount, setAmount] = useState('');
  const [billingCycle, setBillingCycle] = useState<SubscriptionItem['billing_cycle']>('Monthly');
  const [nextBillingDate, setNextBillingDate] = useState('');

  const activeSubs = subscriptions.filter(s => s.is_active);
  
  // Total Monthly Burn
  const monthlyTotal = activeSubs.reduce((sum, s) => {
    if (s.billing_cycle === 'Yearly') return sum + Math.round(s.amount / 12);
    if (s.billing_cycle === 'Quarterly') return sum + Math.round(s.amount / 3);
    return sum + s.amount;
  }, 0);

  const yearlyTotal = monthlyTotal * 12;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !amount || !nextBillingDate) return;

    addSubscription({
      name,
      category,
      amount: Number(amount),
      billing_cycle: billingCycle,
      next_billing_date: nextBillingDate,
      is_active: true,
    });

    setName('');
    setAmount('');
    setNextBillingDate('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Metric */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
              <Tv size={18} />
            </span>
            <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
              Digital Subscriptions & Memberships
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Centralized hub to audit recurring streaming, cloud storage, music, and AI productivity tools.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right mr-2">
            <div className="text-xs text-slate-400 font-medium">Monthly Burn Rate</div>
            <div className="text-xl font-extrabold text-rose-600 dark:text-rose-400">
              ₹{monthlyTotal.toLocaleString('en-IN')}<span className="text-xs text-slate-400 font-normal">/mo</span>
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 shadow-md shadow-rose-600/20 active:scale-95 transition-all"
          >
            <Plus size={16} />
            <span>Add Subscription</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Active Subscriptions
          </span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {activeSubs.length} Services
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            {subscriptions.length - activeSubs.length} paused / inactive
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Monthly Equivalent
          </span>
          <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-1">
            ₹{monthlyTotal.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            Recurring monthly deduction
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Yearly Projected Cost
          </span>
          <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">
            ₹{yearlyTotal.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            Annual recurring budget impact
          </div>
        </div>
      </div>

      {/* Subscriptions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subscriptions.map(sub => (
          <div
            key={sub.id}
            className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
              sub.is_active
                ? 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-900/40 border-dashed border-slate-300 dark:border-slate-800 opacity-60'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {sub.category}
                </span>

                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  sub.is_active
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                }`}>
                  {sub.is_active ? 'Active ✓' : 'Paused'}
                </span>
              </div>

              <div className="mt-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {sub.name}
                </h3>
                <div className="text-xs text-slate-400 mt-0.5">
                  Billed {sub.billing_cycle}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-[10px] text-slate-400">Next Renewal</div>
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                    <Calendar size={12} />
                    <span>{sub.next_billing_date}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-slate-400">Cost</div>
                  <div className="text-base font-extrabold text-slate-900 dark:text-white">
                    ₹{sub.amount.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => toggleSubscriptionActive(sub.id)}
                className={`flex-1 py-1.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                  sub.is_active
                    ? 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                {sub.is_active ? <PauseCircle size={14} /> : <PlayCircle size={14} />}
                <span>{sub.is_active ? 'Pause Service' : 'Resume Service'}</span>
              </button>

              <button
                onClick={() => deleteSubscription(sub.id)}
                className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Subscription Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Add Recurring Subscription
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Service Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Netflix Premium, Spotify Family"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="Entertainment">Entertainment</option>
                    <option value="Music">Music</option>
                    <option value="Productivity">Productivity</option>
                    <option value="Cloud & Storage">Cloud & Storage</option>
                    <option value="News & Learning">News & Learning</option>
                    <option value="Fitness">Fitness</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Billing Cycle
                  </label>
                  <select
                    value={billingCycle}
                    onChange={e => setBillingCycle(e.target.value as any)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                    <option value="Yearly">Yearly</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Cost (₹)
                  </label>
                  <input
                    type="number"
                    placeholder="649"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Next Renewal Date
                  </label>
                  <input
                    type="date"
                    value={nextBillingDate}
                    onChange={e => setNextBillingDate(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    required
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-md shadow-rose-600/20"
                >
                  Save Subscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
