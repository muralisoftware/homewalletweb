import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  Theme,
  ExpenseItem,
  BillItem,
  LoanItem,
  SubscriptionItem,
  MaintenanceTask,
  QuickNote,
  DocumentRecord,
  FamilyMember,
} from './types';
import {
  INITIAL_EXPENSES,
  INITIAL_BILLS,
  INITIAL_LOANS,
  INITIAL_SUBSCRIPTIONS,
  INITIAL_MAINTENANCE,
  INITIAL_NOTES,
  INITIAL_DOCUMENTS,
  INITIAL_FAMILY,
} from './mockData';

interface FinanceContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  monthlyBudget: number;
  setMonthlyBudget: (amount: number) => void;
  
  // Expenses
  expenses: ExpenseItem[];
  addExpense: (item: Omit<ExpenseItem, 'id'>) => void;
  deleteExpense: (id: string) => void;

  // Bills
  bills: BillItem[];
  addBill: (item: Omit<BillItem, 'id'>) => void;
  toggleBillPaid: (id: string) => void;
  deleteBill: (id: string) => void;

  // Loans
  loans: LoanItem[];
  addLoan: (item: Omit<LoanItem, 'id'>) => void;
  payEmi: (id: string) => void;
  deleteLoan: (id: string) => void;

  // Subscriptions
  subscriptions: SubscriptionItem[];
  addSubscription: (item: Omit<SubscriptionItem, 'id'>) => void;
  toggleSubscriptionActive: (id: string) => void;
  deleteSubscription: (id: string) => void;

  // Maintenance
  maintenanceTasks: MaintenanceTask[];
  addMaintenanceTask: (item: Omit<MaintenanceTask, 'id'>) => void;
  toggleMaintenanceComplete: (id: string) => void;
  deleteMaintenanceTask: (id: string) => void;

  // Notes
  notes: QuickNote[];
  addNote: (item: Omit<QuickNote, 'id' | 'updated_at'>) => void;
  togglePinNote: (id: string) => void;
  deleteNote: (id: string) => void;

  // Documents
  documents: DocumentRecord[];
  addDocument: (item: Omit<DocumentRecord, 'id'>) => void;
  deleteDocument: (id: string) => void;

  // Family
  familyMembers: FamilyMember[];
  addFamilyMember: (item: Omit<FamilyMember, 'id'>) => void;
  deleteFamilyMember: (id: string) => void;

  // Global reset
  resetToDefaults: () => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setThemeState] = useState<Theme>(() => {
    return (localStorage.getItem('hw-theme') as Theme) || 'default';
  });

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('hw-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Budget
  const [monthlyBudget, setMonthlyBudgetState] = useState<number>(() => {
    const saved = localStorage.getItem('hw-budget');
    return saved ? Number(saved) : 65000;
  });

  const setMonthlyBudget = (amount: number) => {
    setMonthlyBudgetState(amount);
    localStorage.setItem('hw-budget', amount.toString());
  };

  // State with LocalStorage persistence
  const [expenses, setExpenses] = useState<ExpenseItem[]>(() => {
    const saved = localStorage.getItem('hw-expenses');
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });

  const [bills, setBills] = useState<BillItem[]>(() => {
    const saved = localStorage.getItem('hw-bills');
    return saved ? JSON.parse(saved) : INITIAL_BILLS;
  });

  const [loans, setLoans] = useState<LoanItem[]>(() => {
    const saved = localStorage.getItem('hw-loans');
    return saved ? JSON.parse(saved) : INITIAL_LOANS;
  });

  const [subscriptions, setSubscriptions] = useState<SubscriptionItem[]>(() => {
    const saved = localStorage.getItem('hw-subscriptions');
    return saved ? JSON.parse(saved) : INITIAL_SUBSCRIPTIONS;
  });

  const [maintenanceTasks, setMaintenanceTasks] = useState<MaintenanceTask[]>(() => {
    const saved = localStorage.getItem('hw-maintenance');
    return saved ? JSON.parse(saved) : INITIAL_MAINTENANCE;
  });

  const [notes, setNotes] = useState<QuickNote[]>(() => {
    const saved = localStorage.getItem('hw-notes');
    return saved ? JSON.parse(saved) : INITIAL_NOTES;
  });

  const [documents, setDocuments] = useState<DocumentRecord[]>(() => {
    const saved = localStorage.getItem('hw-documents');
    return saved ? JSON.parse(saved) : INITIAL_DOCUMENTS;
  });

  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(() => {
    const saved = localStorage.getItem('hw-family');
    return saved ? JSON.parse(saved) : INITIAL_FAMILY;
  });

  // Sync to localStorage
  useEffect(() => { localStorage.setItem('hw-expenses', JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem('hw-bills', JSON.stringify(bills)); }, [bills]);
  useEffect(() => { localStorage.setItem('hw-loans', JSON.stringify(loans)); }, [loans]);
  useEffect(() => { localStorage.setItem('hw-subscriptions', JSON.stringify(subscriptions)); }, [subscriptions]);
  useEffect(() => { localStorage.setItem('hw-maintenance', JSON.stringify(maintenanceTasks)); }, [maintenanceTasks]);
  useEffect(() => { localStorage.setItem('hw-notes', JSON.stringify(notes)); }, [notes]);
  useEffect(() => { localStorage.setItem('hw-documents', JSON.stringify(documents)); }, [documents]);
  useEffect(() => { localStorage.setItem('hw-family', JSON.stringify(familyMembers)); }, [familyMembers]);

  // Actions
  const addExpense = (item: Omit<ExpenseItem, 'id'>) => {
    const newItem: ExpenseItem = { ...item, id: `exp-${Date.now()}` };
    setExpenses(prev => [newItem, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const addBill = (item: Omit<BillItem, 'id'>) => {
    const newItem: BillItem = { ...item, id: `bill-${Date.now()}` };
    setBills(prev => [newItem, ...prev]);
  };

  const toggleBillPaid = (id: string) => {
    setBills(prev => prev.map(b => b.id === id ? { ...b, is_paid: !b.is_paid } : b));
  };

  const deleteBill = (id: string) => {
    setBills(prev => prev.filter(b => b.id !== id));
  };

  const addLoan = (item: Omit<LoanItem, 'id'>) => {
    const newItem: LoanItem = { ...item, id: `loan-${Date.now()}` };
    setLoans(prev => [newItem, ...prev]);
  };

  const payEmi = (id: string) => {
    setLoans(prev => prev.map(l => {
      if (l.id === id) {
        const newBalance = Math.max(0, l.outstanding_balance - (l.emi_amount * 0.75));
        return {
          ...l,
          outstanding_balance: newBalance,
          payments_count: l.payments_count + 1,
        };
      }
      return l;
    }));
  };

  const deleteLoan = (id: string) => {
    setLoans(prev => prev.filter(l => l.id !== id));
  };

  const addSubscription = (item: Omit<SubscriptionItem, 'id'>) => {
    const newItem: SubscriptionItem = { ...item, id: `sub-${Date.now()}` };
    setSubscriptions(prev => [newItem, ...prev]);
  };

  const toggleSubscriptionActive = (id: string) => {
    setSubscriptions(prev => prev.map(s => s.id === id ? { ...s, is_active: !s.is_active } : s));
  };

  const deleteSubscription = (id: string) => {
    setSubscriptions(prev => prev.filter(s => s.id !== id));
  };

  const addMaintenanceTask = (item: Omit<MaintenanceTask, 'id'>) => {
    const newItem: MaintenanceTask = { ...item, id: `maint-${Date.now()}` };
    setMaintenanceTasks(prev => [newItem, ...prev]);
  };

  const toggleMaintenanceComplete = (id: string) => {
    setMaintenanceTasks(prev => prev.map(m => m.id === id ? { ...m, is_completed: !m.is_completed } : m));
  };

  const deleteMaintenanceTask = (id: string) => {
    setMaintenanceTasks(prev => prev.filter(m => m.id !== id));
  };

  const addNote = (item: Omit<QuickNote, 'id' | 'updated_at'>) => {
    const newItem: QuickNote = {
      ...item,
      id: `note-${Date.now()}`,
      updated_at: new Date().toISOString().split('T')[0],
    };
    setNotes(prev => [newItem, ...prev]);
  };

  const togglePinNote = (id: string) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, is_pinned: !n.is_pinned } : n));
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const addDocument = (item: Omit<DocumentRecord, 'id'>) => {
    const newItem: DocumentRecord = { ...item, id: `doc-${Date.now()}` };
    setDocuments(prev => [newItem, ...prev]);
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  const addFamilyMember = (item: Omit<FamilyMember, 'id'>) => {
    const newItem: FamilyMember = { ...item, id: `fam-${Date.now()}` };
    setFamilyMembers(prev => [...prev, newItem]);
  };

  const deleteFamilyMember = (id: string) => {
    setFamilyMembers(prev => prev.filter(f => f.id !== id));
  };

  const resetToDefaults = () => {
    setExpenses(INITIAL_EXPENSES);
    setBills(INITIAL_BILLS);
    setLoans(INITIAL_LOANS);
    setSubscriptions(INITIAL_SUBSCRIPTIONS);
    setMaintenanceTasks(INITIAL_MAINTENANCE);
    setNotes(INITIAL_NOTES);
    setDocuments(INITIAL_DOCUMENTS);
    setFamilyMembers(INITIAL_FAMILY);
    setMonthlyBudget(65000);
  };

  return (
    <FinanceContext.Provider
      value={{
        theme,
        setTheme,
        monthlyBudget,
        setMonthlyBudget,
        expenses,
        addExpense,
        deleteExpense,
        bills,
        addBill,
        toggleBillPaid,
        deleteBill,
        loans,
        addLoan,
        payEmi,
        deleteLoan,
        subscriptions,
        addSubscription,
        toggleSubscriptionActive,
        deleteSubscription,
        maintenanceTasks,
        addMaintenanceTask,
        toggleMaintenanceComplete,
        deleteMaintenanceTask,
        notes,
        addNote,
        togglePinNote,
        deleteNote,
        documents,
        addDocument,
        deleteDocument,
        familyMembers,
        addFamilyMember,
        deleteFamilyMember,
        resetToDefaults,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
