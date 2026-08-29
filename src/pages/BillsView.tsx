import React, { useState } from 'react';
import {
  Receipt,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Calendar,
  Zap,
  Droplets,
  Wifi,
  Flame,
  Shield,
  CreditCard,
  Building
} from 'lucide-react';
import { useFinance } from '../FinanceContext';
import type { BillItem } from '../types';

export const BillsView: React.FC = () => {
  const { bills, addBill, toggleBillPaid, deleteBill } = useFinance();
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [billType, setBillType] = useState<BillItem['bill_type']>('electricity');
  const [provider, setProvider] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [frequency, setFrequency] = useState<BillItem['frequency']>('Monthly');
  const [notes, setNotes] = useState('');

  const unpaidBills = bills.filter(b => !b.is_paid);
  const paidBills = bills.filter(b => b.is_paid);
  const totalUnpaid = unpaidBills.reduce((sum, b) => sum + b.amount, 0);

  const getBillIcon = (type: BillItem['bill_type']) => {
    switch (type) {
      case 'electricity': return <Zap size={18} className="text-amber-500" />;
      case 'water': return <Droplets size={18} className="text-sky-500" />;
      case 'internet': return <Wifi size={18} className="text-indigo-500" />;
      case 'gas': return <Flame size={18} className="text-orange-500" />;
      case 'insurance': return <Shield size={18} className="text-emerald-500" />;
      case 'credit_card': return <CreditCard size={18} className="text-rose-500" />;
      default: return <Building size={18} className="text-slate-500" />;
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!provider || !amount || !dueDate) return;

    addBill({
      bill_type: billType,
      provider,
      amount: Number(amount),
      due_date: dueDate,
      frequency,
      is_paid: false,
      notes,
    });

    setProvider('');
    setAmount('');
    setDueDate('');
    setNotes('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
              <Receipt size={18} />
            </span>
            <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
              Household Invoices & Bill Reminders
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Automated recurring reminders for Electricity, Wi-Fi, Piped Gas, Water and Insurances.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right mr-2">
            <div className="text-xs text-slate-400 font-medium">Pending Dues</div>
            <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400">
              ₹{totalUnpaid.toLocaleString('en-IN')}
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 shadow-md shadow-amber-600/20 active:scale-95 transition-all"
          >
            <Plus size={16} />
            <span>Create Bill Reminder</span>
          </button>
        </div>
      </div>

      {/* Unpaid Urgent Bills Grid */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Clock size={15} className="text-amber-500" />
          <span>Pending Obligations ({unpaidBills.length})</span>
        </h2>

        {unpaidBills.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm text-slate-400 text-sm flex flex-col items-center gap-2">
            <CheckCircle2 size={36} className="text-emerald-500" />
            <span className="font-semibold text-slate-700 dark:text-slate-200">Zero Unpaid Invoices!</span>
            <span className="text-xs">All family utility and recurring dues are fully up to date.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {unpaidBills.map(bill => (
              <div
                key={bill.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-amber-200 dark:border-amber-900/60 shadow-sm relative overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                      {getBillIcon(bill.bill_type)}
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      {bill.frequency}
                    </span>
                  </div>

                  <div className="mt-3">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {bill.provider}
                    </h3>
                    <div className="text-xs text-slate-400 capitalize mt-0.5">
                      {bill.bill_type.replace('_', ' ')}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div>
                      <div className="text-[10px] text-slate-400">Due Date</div>
                      <div className="text-xs font-semibold text-amber-700 dark:text-amber-400 flex items-center gap-1">
                        <Calendar size={12} />
                        <span>{bill.due_date}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-[10px] text-slate-400">Amount Due</div>
                      <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                        ₹{bill.amount.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    onClick={() => toggleBillPaid(bill.id)}
                    className="flex-1 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                  >
                    <CheckCircle2 size={14} />
                    <span>Mark as Paid</span>
                  </button>

                  <button
                    onClick={() => deleteBill(bill.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-500 border border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Paid Bills Archive */}
      {paidBills.length > 0 && (
        <div className="space-y-3 pt-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-500" />
            <span>Settled Invoices Archive ({paidBills.length})</span>
          </h2>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 uppercase tracking-wider text-[10px] font-bold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-3 px-4">Provider</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Cycle</th>
                  <th className="py-3 px-4">Paid Due Date</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {paidBills.map(bill => (
                  <tr key={bill.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                      {bill.provider}
                    </td>
                    <td className="py-3 px-4 capitalize text-slate-500">
                      {bill.bill_type.replace('_', ' ')}
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {bill.frequency}
                    </td>
                    <td className="py-3 px-4 text-slate-500 font-mono text-[11px]">
                      {bill.due_date}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900 dark:text-white">
                      ₹{bill.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        Paid ✓
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => toggleBillPaid(bill.id)}
                        className="text-[11px] text-amber-600 hover:underline font-semibold"
                      >
                        Re-open
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Bill Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                New Household Bill Reminder
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                ✕
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Bill Category
                </label>
                <select
                  value={billType}
                  onChange={e => setBillType(e.target.value as any)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="electricity">⚡ Electricity</option>
                  <option value="water">💧 Water Tax</option>
                  <option value="internet">🌐 Internet / Wi-Fi</option>
                  <option value="gas">🔥 Gas Cylinder / Pipe</option>
                  <option value="insurance">🛡️ Health / Term Insurance</option>
                  <option value="credit_card">💳 Credit Card Bill</option>
                  <option value="school">🏫 School Fees</option>
                  <option value="rent">🏠 House Rent</option>
                  <option value="other">📦 Other Bill</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Provider Name / Utility Board
                </label>
                <input
                  type="text"
                  placeholder="e.g., TANGEDCO Electricity, ACT Fibernet"
                  value={provider}
                  onChange={e => setProvider(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    placeholder="2450"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Payment Cycle
                </label>
                <select
                  value={frequency}
                  onChange={e => setFrequency(e.target.value as any)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Yearly">Yearly</option>
                </select>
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
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 shadow-md shadow-amber-600/20"
                >
                  Save Bill Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
