import React, { useState } from 'react';
import {
  Landmark,
  Plus,
  Trash2,
  Calendar,
  Percent,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  Sparkles,
  DollarSign
} from 'lucide-react';
import { useFinance } from '../FinanceContext';
import type { LoanItem } from '../types';
import confetti from 'canvas-confetti';

export const LoansView: React.FC = () => {
  const { loans, addLoan, payEmi, deleteLoan } = useFinance();
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [loanType, setLoanType] = useState<LoanItem['loan_type']>('Home Loan');
  const [bankName, setBankName] = useState('');
  const [principalAmount, setPrincipalAmount] = useState('');
  const [emiAmount, setEmiAmount] = useState('');
  const [interestRate, setInterestRate] = useState('8.5');
  const [tenureMonths, setTenureMonths] = useState('120');
  const [emiDueDay, setEmiDueDay] = useState('10');

  const totalPrincipal = loans.reduce((sum, l) => sum + l.principal_amount, 0);
  const totalOutstanding = loans.reduce((sum, l) => sum + l.outstanding_balance, 0);
  const totalMonthlyEmi = loans.reduce((sum, l) => sum + l.emi_amount, 0);

  const handlePayEmi = (loan: LoanItem) => {
    payEmi(loan.id);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !bankName || !principalAmount || !emiAmount) return;

    const principal = Number(principalAmount);
    addLoan({
      title,
      loan_type: loanType,
      bank_name: bankName,
      principal_amount: principal,
      outstanding_balance: principal,
      emi_amount: Number(emiAmount),
      interest_rate: Number(interestRate),
      tenure_months: Number(tenureMonths),
      emi_due_day: Number(emiDueDay),
      start_date: new Date().toISOString().split('T')[0],
      payments_count: 0,
    });

    setTitle('');
    setBankName('');
    setPrincipalAmount('');
    setEmiAmount('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Metrics */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
              <Landmark size={18} />
            </span>
            <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
              Loans & EMI Payoff Tracker
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Monitor principal debt amortization, payoff progress bars, and upcoming monthly EMI deductions.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-md shadow-indigo-600/20 active:scale-95 transition-all"
        >
          <Plus size={16} />
          <span>Add Loan Record</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Total Outstanding Balance
          </span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            ₹{totalOutstanding.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            Initial Principal: ₹{totalPrincipal.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Monthly EMI Commitments
          </span>
          <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">
            ₹{totalMonthlyEmi.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            Across {loans.length} active credit facilities
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Overall Debt Reduction
          </span>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
            {totalPrincipal > 0 ? Math.round(((totalPrincipal - totalOutstanding) / totalPrincipal) * 100) : 0}% Paid Off
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            ₹{(totalPrincipal - totalOutstanding).toLocaleString('en-IN')} cleared so far
          </div>
        </div>
      </div>

      {/* Loans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {loans.map(loan => {
          const paidAmount = loan.principal_amount - loan.outstanding_balance;
          const paidPercentage = Math.min(100, Math.round((paidAmount / loan.principal_amount) * 100));

          return (
            <div
              key={loan.id}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 relative"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                    {loan.loan_type} • {loan.bank_name}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1.5">
                    {loan.title}
                  </h3>
                </div>

                <button
                  onClick={() => deleteLoan(loan.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  title="Remove loan"
                >
                  <Trash2 size={15} />
                </button>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-500">Paid: ₹{paidAmount.toLocaleString('en-IN')} ({paidPercentage}%)</span>
                  <span className="text-slate-900 dark:text-white font-bold">
                    Balance: ₹{loan.outstanding_balance.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500 rounded-full"
                    style={{ width: `${paidPercentage}%` }}
                  />
                </div>
              </div>

              {/* Details specs */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[10px] text-slate-400">Monthly EMI</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    ₹{loan.emi_amount.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[10px] text-slate-400">Interest Rate</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {loan.interest_rate}% p.a.
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[10px] text-slate-400">EMI Due Day</div>
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    {loan.emi_due_day}th of Month
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex items-center justify-between">
                <div className="text-[11px] text-slate-400">
                  {loan.payments_count} EMI payments recorded
                </div>

                <button
                  onClick={() => handlePayEmi(loan)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm flex items-center gap-1.5 active:scale-95 transition-all"
                >
                  <CheckCircle2 size={14} />
                  <span>Record EMI Paid</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Add Loan Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Add Loan Facility / EMI Plan
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Loan Name / Purpose
                </label>
                <input
                  type="text"
                  placeholder="e.g., Home Renovation Loan"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Loan Category
                  </label>
                  <select
                    value={loanType}
                    onChange={e => setLoanType(e.target.value as any)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="Home Loan">Home Loan</option>
                    <option value="Car Loan">Car Loan</option>
                    <option value="Personal Loan">Personal Loan</option>
                    <option value="Education">Education Loan</option>
                    <option value="Gold Loan">Gold Loan</option>
                    <option value="Credit Card EMI">Credit Card EMI</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Lending Bank / Institution
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., SBI, HDFC, ICICI"
                    value={bankName}
                    onChange={e => setBankName(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Principal Amount (₹)
                  </label>
                  <input
                    type="number"
                    placeholder="1000000"
                    value={principalAmount}
                    onChange={e => setPrincipalAmount(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Monthly EMI (₹)
                  </label>
                  <input
                    type="number"
                    placeholder="15000"
                    value={emiAmount}
                    onChange={e => setEmiAmount(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Interest Rate (% p.a.)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={interestRate}
                    onChange={e => setInterestRate(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    EMI Due Day (1-31)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="31"
                    value={emiDueDay}
                    onChange={e => setEmiDueDay(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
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
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/20"
                >
                  Save Loan Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
