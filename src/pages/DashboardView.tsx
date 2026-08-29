import React, { useState } from 'react';
import {
  TrendingDown,
  Receipt,
  Landmark,
  Tv,
  Wrench,
  FileSpreadsheet,
  FileText,
  PlusCircle,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle,
  Clock,
  CheckCircle2,
  Calendar,
  Wallet,
  Sparkles,
  ChevronRight,
  CreditCard
} from 'lucide-react';
import { useFinance } from '../FinanceContext';
import type { NavTab } from '../components/Navbar';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

interface DashboardViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenQuickAdd: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate, onOpenQuickAdd }) => {
  const {
    monthlyBudget,
    setMonthlyBudget,
    expenses,
    bills,
    loans,
    subscriptions,
    maintenanceTasks,
    toggleBillPaid,
  } = useFinance();

  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState(monthlyBudget.toString());

  // Calculations
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remainingBudget = monthlyBudget - totalExpenses;
  const budgetSpentPct = Math.min(100, Math.round((totalExpenses / (monthlyBudget || 1)) * 100));

  const totalMonthlyEmi = loans.reduce((sum, l) => sum + l.emi_amount, 0);
  const totalLoanBalance = loans.reduce((sum, l) => sum + l.outstanding_balance, 0);

  const activeSubs = subscriptions.filter(s => s.is_active);
  const monthlySubsCost = activeSubs.reduce((sum, s) => {
    if (s.billing_cycle === 'Yearly') return sum + Math.round(s.amount / 12);
    if (s.billing_cycle === 'Quarterly') return sum + Math.round(s.amount / 3);
    return sum + s.amount;
  }, 0);

  const unpaidBills = bills.filter(b => !b.is_paid);
  const totalUnpaidBillsAmount = unpaidBills.reduce((sum, b) => sum + b.amount, 0);

  const pendingMaintenance = maintenanceTasks.filter(m => !m.is_completed);

  // Category breakdown for visualization
  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {} as Record<string, number>);

  const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);

  // Export to Excel
  const handleExportExcel = () => {
    const wb = XLSX.utils.book_new();

    const summaryData = [
      ['HomeWallet — Financial Dashboard Summary'],
      ['Generated On', new Date().toLocaleString('en-IN')],
      ['Developer', 'Murali Palanisamy (muralisoftware)'],
      [],
      ['Metric', 'Amount (INR)'],
      ['Monthly Budget Limit', monthlyBudget],
      ['Total Expenses Incurred', totalExpenses],
      ['Remaining Disposable Savings', remainingBudget],
      ['Monthly Total Loan EMIs', totalMonthlyEmi],
      ['Total Outstanding Debt', totalLoanBalance],
      ['Recurring Subscriptions (Monthly Equiv)', monthlySubsCost],
      ['Pending Unpaid Bills Amount', totalUnpaidBillsAmount],
    ];
    const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

    // Expenses Sheet
    const expensesRows = expenses.map(e => ({
      Date: e.date,
      Title: e.title,
      Category: e.category.toUpperCase(),
      PaymentMode: e.payment_mode,
      Amount: e.amount,
      Notes: e.notes || '',
    }));
    const wsExpenses = XLSX.utils.json_to_sheet(expensesRows);
    XLSX.utils.book_append_sheet(wb, wsExpenses, 'Expenses');

    // Bills Sheet
    const billsRows = bills.map(b => ({
      Type: b.bill_type.toUpperCase(),
      Provider: b.provider,
      Amount: b.amount,
      DueDate: b.due_date,
      Frequency: b.frequency,
      Status: b.is_paid ? 'PAID' : 'PENDING',
    }));
    const wsBills = XLSX.utils.json_to_sheet(billsRows);
    XLSX.utils.book_append_sheet(wb, wsBills, 'Bills');

    XLSX.writeFile(wb, `HomeWallet_Finance_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  // Export to PDF
  const handleExportPdf = () => {
    const doc = new jsPDF();

    doc.setFillColor(2, 48, 32);
    doc.rect(0, 0, 210, 24, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('HomeWallet — Smart Family Finance Summary', 14, 15);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generated: ${new Date().toLocaleDateString('en-IN')} | By muralisoftware`, 14, 20);

    // Key metrics overview table
    autoTable(doc, {
      startY: 30,
      head: [['Financial Health Indicator', 'Value (INR)', 'Status']],
      body: [
        ['Monthly Household Budget', `Rs. ${monthlyBudget.toLocaleString('en-IN')}`, 'Configured Target'],
        ['Total Month-to-Date Expenses', `Rs. ${totalExpenses.toLocaleString('en-IN')}`, `${budgetSpentPct}% of Budget Spent`],
        ['Available Remaining Balance', `Rs. ${remainingBudget.toLocaleString('en-IN')}`, remainingBudget >= 0 ? 'Healthy Surplus' : 'Overbudget Alert'],
        ['Total Monthly EMI Commitments', `Rs. ${totalMonthlyEmi.toLocaleString('en-IN')}`, `${loans.length} Active Loans`],
        ['Total Outstanding Principal Debt', `Rs. ${totalLoanBalance.toLocaleString('en-IN')}`, 'Secured / Unsecured'],
        ['Pending Bill Obligations', `Rs. ${totalUnpaidBillsAmount.toLocaleString('en-IN')}`, `${unpaidBills.length} Unpaid Invoices`],
      ],
      theme: 'grid',
      headStyles: { fillColor: [2, 48, 32], textColor: 255, fontStyle: 'bold' },
      styles: { fontSize: 9 },
    });

    // Recent Expenses Table
    const lastTableY = (doc as any).lastAutoTable.finalY || 100;
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Recent Family Expenses Log', 14, lastTableY + 12);

    const expenseTableRows = expenses.slice(0, 8).map(e => [
      e.date,
      e.title,
      e.category.toUpperCase(),
      e.payment_mode,
      `Rs. ${e.amount.toLocaleString('en-IN')}`,
    ]);

    autoTable(doc, {
      startY: lastTableY + 16,
      head: [['Date', 'Description', 'Category', 'Mode', 'Amount']],
      body: expenseTableRows,
      theme: 'striped',
      headStyles: { fillColor: [15, 118, 110], textColor: 255 },
      styles: { fontSize: 8 },
    });

    doc.save(`HomeWallet_Statement_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Overview & Export Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              <Sparkles size={16} />
            </span>
            <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
              Family Financial Sanctuary
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time telemetry of your household spending, loans, bills, and maintenance schedules.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleExportExcel}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all"
            title="Download Full Financial Spreadsheet"
          >
            <FileSpreadsheet size={15} className="text-emerald-600 dark:text-emerald-400" />
            <span>Export Excel</span>
          </button>

          <button
            onClick={handleExportPdf}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all"
            title="Download Clean PDF Statement"
          >
            <FileText size={15} className="text-rose-600 dark:text-rose-400" />
            <span>Export PDF</span>
          </button>

          <button
            onClick={onOpenQuickAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md shadow-emerald-600/20 active:scale-95 transition-all"
          >
            <PlusCircle size={15} />
            <span>Add Expense</span>
          </button>
        </div>
      </div>

      {/* 2. Top 4 Core Financial Telemetry Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Monthly Budget & Spent */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Monthly Budget
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <Wallet size={18} />
            </div>
          </div>

          <div className="mt-3">
            {isEditingBudget ? (
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="number"
                  value={budgetInput}
                  onChange={e => setBudgetInput(e.target.value)}
                  className="w-full text-lg font-bold px-2 py-1 rounded border border-emerald-500 bg-emerald-50/50"
                  autoFocus
                />
                <button
                  onClick={() => {
                    setMonthlyBudget(Number(budgetInput) || 65000);
                    setIsEditingBudget(false);
                  }}
                  className="px-2 py-1 text-xs font-bold bg-emerald-600 text-white rounded"
                >
                  Save
                </button>
              </div>
            ) : (
              <div 
                onClick={() => setIsEditingBudget(true)}
                className="cursor-pointer group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors"
                title="Click to edit monthly budget"
              >
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  ₹{monthlyBudget.toLocaleString('en-IN')}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">Click to adjust limit ✎</div>
              </div>
            )}
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-500">Spent: ₹{totalExpenses.toLocaleString('en-IN')}</span>
              <span className={budgetSpentPct > 85 ? 'text-rose-500' : 'text-emerald-600'}>
                {budgetSpentPct}%
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  budgetSpentPct > 90
                    ? 'bg-rose-500'
                    : budgetSpentPct > 70
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
                style={{ width: `${budgetSpentPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Card 2: Upcoming Unpaid Bills */}
        <div 
          onClick={() => onNavigate('bills')}
          className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm cursor-pointer hover:border-amber-400/60 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Pending Bills ({unpaidBills.length})
            </span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
              <Receipt size={18} />
            </div>
          </div>

          <div className="mt-3">
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
              ₹{totalUnpaidBillsAmount.toLocaleString('en-IN')}
            </div>
            <div className="text-xs text-amber-600 dark:text-amber-400 font-semibold mt-1 flex items-center gap-1">
              <Clock size={13} />
              <span>{unpaidBills.length > 0 ? `${unpaidBills.length} Invoices Due Soon` : 'All Bills Paid!'}</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 group-hover:text-amber-600 transition-colors">
            <span>Manage bill alerts</span>
            <ChevronRight size={14} />
          </div>
        </div>

        {/* Card 3: Loans & Active EMIs */}
        <div 
          onClick={() => onNavigate('loans')}
          className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm cursor-pointer hover:border-indigo-400/60 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Monthly Loans EMI
            </span>
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <Landmark size={18} />
            </div>
          </div>

          <div className="mt-3">
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
              ₹{totalMonthlyEmi.toLocaleString('en-IN')}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Balance: ₹{(totalLoanBalance / 100000).toFixed(2)} Lakhs
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 group-hover:text-indigo-600 transition-colors">
            <span>{loans.length} Active Loans Tracker</span>
            <ChevronRight size={14} />
          </div>
        </div>

        {/* Card 4: Subscriptions & Maintenance */}
        <div 
          onClick={() => onNavigate('subscriptions')}
          className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm cursor-pointer hover:border-rose-400/60 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Recurring Services
            </span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
              <Tv size={18} />
            </div>
          </div>

          <div className="mt-3">
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
              ₹{monthlySubsCost.toLocaleString('en-IN')}<span className="text-xs text-slate-400 font-normal">/mo</span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {activeSubs.length} Active • {pendingMaintenance.length} Maint Tasks
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 group-hover:text-rose-600 transition-colors">
            <span>Audit subscriptions</span>
            <ChevronRight size={14} />
          </div>
        </div>

      </div>

      {/* 3. Main Dashboard 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Recent Expenses & Category Breakdown (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Recent Spending Log */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Recent Household Expenses
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Latest transactions recorded for the family
                </p>
              </div>

              <button
                onClick={() => onNavigate('expenses')}
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
              >
                <span>View Full Log</span>
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {expenses.slice(0, 5).map(exp => (
                <div key={exp.id} className="py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 font-bold text-sm">
                      {exp.category === 'grocery' ? '🛒' :
                       exp.category === 'food' ? '🍕' :
                       exp.category === 'fuel' ? '⛽' :
                       exp.category === 'medical' ? '💊' :
                       exp.category === 'bills' ? '💡' :
                       exp.category === 'education' ? '📚' :
                       exp.category === 'entertainment' ? '🎬' : '🛍️'}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {exp.title}
                      </div>
                      <div className="text-xs text-slate-400 flex items-center gap-2">
                        <span>{exp.date}</span>
                        <span>•</span>
                        <span className="uppercase text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {exp.payment_mode}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      -₹{exp.amount.toLocaleString('en-IN')}
                    </div>
                    <div className="text-[11px] text-slate-400 capitalize">
                      {exp.category}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spending By Category Visualization */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
              Spending Distribution By Category
            </h3>

            <div className="space-y-3">
              {sortedCategories.map(([cat, amount]) => {
                const pct = Math.round((amount / (totalExpenses || 1)) * 100);
                return (
                  <div key={cat} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="capitalize text-slate-700 dark:text-slate-300">
                        {cat}
                      </span>
                      <span className="text-slate-900 dark:text-white font-bold">
                        ₹{amount.toLocaleString('en-IN')} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Urgent Action Center (1 Col) */}
        <div className="space-y-6">
          
          {/* Urgent Bills Action List */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Receipt size={17} className="text-amber-500" />
                <span>Upcoming Due Bills</span>
              </h3>
              <button 
                onClick={() => onNavigate('bills')}
                className="text-xs font-bold text-amber-600 hover:text-amber-700"
              >
                View All
              </button>
            </div>

            {unpaidBills.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-xs flex flex-col items-center gap-2">
                <CheckCircle2 size={28} className="text-emerald-500" />
                <span>Great job! All bills are currently settled.</span>
              </div>
            ) : (
              <div className="space-y-3">
                {unpaidBills.slice(0, 4).map(bill => (
                  <div 
                    key={bill.id}
                    className="p-3 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {bill.provider}
                      </div>
                      <div className="text-[11px] text-amber-700 dark:text-amber-400 flex items-center gap-1 mt-0.5">
                        <Clock size={11} />
                        <span>Due: {bill.due_date}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                        ₹{bill.amount.toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => toggleBillPaid(bill.id)}
                        className="px-2 py-1 rounded-lg text-[10px] font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                        title="Mark Bill as Settled"
                      >
                        Pay
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pending Home Maintenance Tasks */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Wrench size={17} className="text-emerald-600" />
                <span>Home Maintenance</span>
              </h3>
              <button 
                onClick={() => onNavigate('maintenance')}
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700"
              >
                Manage
              </button>
            </div>

            <div className="space-y-3">
              {maintenanceTasks.slice(0, 3).map(task => (
                <div 
                  key={task.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {task.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      Due: {task.next_due_date}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white mt-1.5">
                    {task.title}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    Est. Cost: ₹{task.estimated_cost.toLocaleString('en-IN')}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
