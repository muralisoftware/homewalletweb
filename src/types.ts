export type Theme = 'default' | 'darkblue' | 'violet' | 'royalblue' | 'dark';

export interface ExpenseItem {
  id: string;
  title: string;
  amount: number;
  category: 'grocery' | 'food' | 'medical' | 'fuel' | 'education' | 'entertainment' | 'shopping' | 'transport' | 'bills' | 'rent' | 'other';
  date: string;
  payment_mode: 'UPI' | 'Credit Card' | 'Cash' | 'Debit Card' | 'Net Banking';
  notes?: string;
}

export interface BillItem {
  id: string;
  bill_type: 'electricity' | 'water' | 'internet' | 'gas' | 'rent' | 'credit_card' | 'insurance' | 'school' | 'other';
  provider: string;
  amount: number;
  due_date: string;
  frequency: 'Monthly' | 'Quarterly' | 'Yearly';
  is_paid: boolean;
  notes?: string;
}

export interface LoanItem {
  id: string;
  title: string;
  loan_type: 'Home Loan' | 'Car Loan' | 'Personal Loan' | 'Education' | 'Gold Loan' | 'Credit Card EMI';
  bank_name: string;
  principal_amount: number;
  outstanding_balance: number;
  emi_amount: number;
  interest_rate: number;
  tenure_months: number;
  emi_due_day: number;
  start_date: string;
  payments_count: number;
}

export interface SubscriptionItem {
  id: string;
  name: string;
  category: 'Entertainment' | 'Productivity' | 'Music' | 'Cloud & Storage' | 'News & Learning' | 'Fitness';
  amount: number;
  billing_cycle: 'Monthly' | 'Quarterly' | 'Yearly';
  next_billing_date: string;
  is_active: boolean;
  icon?: string;
}

export interface MaintenanceTask {
  id: string;
  title: string;
  category: 'Air Conditioner' | 'Vehicle Service' | 'Water Purifier' | 'Plumbing / Electrical' | 'Appliance' | 'Home Painting';
  frequency: 'Every 3 Months' | 'Every 6 Months' | 'Yearly' | 'One-Time';
  last_service_date: string;
  next_due_date: string;
  estimated_cost: number;
  technician_contact?: string;
  is_completed: boolean;
}

export interface QuickNote {
  id: string;
  title: string;
  content: string;
  color: 'amber' | 'emerald' | 'sky' | 'rose' | 'violet' | 'slate';
  is_pinned: boolean;
  updated_at: string;
  tags?: string[];
}

export interface DocumentRecord {
  id: string;
  title: string;
  category: 'Identity (Aadhaar/PAN/Passport)' | 'Property / Rental Deed' | 'Insurance Policy' | 'Vehicle RC / PUC' | 'Tax & Financial' | 'Medical Records';
  document_number?: string;
  expiry_date?: string;
  file_name?: string;
  file_size?: string;
  notes?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: 'Self' | 'Spouse' | 'Parent' | 'Child' | 'Sibling';
  monthly_contribution: number;
  avatar_color: string;
}
