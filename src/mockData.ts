import type {
  ExpenseItem,
  BillItem,
  LoanItem,
  SubscriptionItem,
  MaintenanceTask,
  QuickNote,
  DocumentRecord,
  FamilyMember,
} from './types';

export const INITIAL_EXPENSES: ExpenseItem[] = [
  { id: 'exp-1', title: 'Monthly Supermarket Provisions', amount: 8450, category: 'grocery', date: '2026-08-25', payment_mode: 'UPI', notes: 'Rice, oil, pulses and pantry staples' },
  { id: 'exp-2', title: 'Family Weekend Dinner', amount: 2340, category: 'food', date: '2026-08-24', payment_mode: 'Credit Card', notes: 'Anniversary celebration' },
  { id: 'exp-3', title: 'Vehicle Full Tank Petrol', amount: 3200, category: 'fuel', date: '2026-08-22', payment_mode: 'UPI', notes: 'City commute and weekend drive' },
  { id: 'exp-4', title: 'Pediatric Health Checkup & Vitamins', amount: 1650, category: 'medical', date: '2026-08-20', payment_mode: 'Debit Card', notes: 'Routine checkup' },
  { id: 'exp-5', title: 'High-Speed Fiber Broadband', amount: 999, category: 'bills', date: '2026-08-18', payment_mode: 'Net Banking', notes: '300 Mbps unlimited plan' },
  { id: 'exp-6', title: 'Semester Study Material & Stationary', amount: 2850, category: 'education', date: '2026-08-15', payment_mode: 'UPI', notes: 'Reference books and science kit' },
  { id: 'exp-7', title: 'Weekend IMAX Movie & Snacks', amount: 1420, category: 'entertainment', date: '2026-08-12', payment_mode: 'UPI', notes: 'Sci-fi movie family tickets' },
  { id: 'exp-8', title: 'House Deep Cleaning Supplies', amount: 1180, category: 'shopping', date: '2026-08-10', payment_mode: 'Cash', notes: 'Disinfectants, microfiber cloths' },
];

export const INITIAL_BILLS: BillItem[] = [
  { id: 'bill-1', bill_type: 'electricity', provider: 'State Electricity Board', amount: 2450, due_date: '2026-09-05', frequency: 'Monthly', is_paid: false, notes: 'Summer AC power consumption' },
  { id: 'bill-2', bill_type: 'internet', provider: 'Airtel Xstream Fiber', amount: 1179, due_date: '2026-09-08', frequency: 'Monthly', is_paid: false, notes: 'Home Gigabit Wi-Fi' },
  { id: 'bill-3', bill_type: 'gas', provider: 'Indane Pipe Gas', amount: 890, due_date: '2026-09-12', frequency: 'Monthly', is_paid: false, notes: 'Piped kitchen gas bill' },
  { id: 'bill-4', bill_type: 'water', provider: 'Municipal Water Board', amount: 450, due_date: '2026-09-15', frequency: 'Quarterly', is_paid: true, notes: 'Q3 Municipal water tax' },
  { id: 'bill-5', bill_type: 'insurance', provider: 'HDFC Ergo Health Suraksha', amount: 14800, due_date: '2026-10-01', frequency: 'Yearly', is_paid: false, notes: 'Family floater health cover ₹15L' },
];

export const INITIAL_LOANS: LoanItem[] = [
  {
    id: 'loan-1',
    title: 'Dream Haven Home Loan',
    loan_type: 'Home Loan',
    bank_name: 'State Bank of India',
    principal_amount: 4500000,
    outstanding_balance: 3120000,
    emi_amount: 39450,
    interest_rate: 8.4,
    tenure_months: 240,
    emi_due_day: 10,
    start_date: '2021-04-15',
    payments_count: 52,
  },
  {
    id: 'loan-2',
    title: 'Electric SUV Green Mobility Loan',
    loan_type: 'Car Loan',
    bank_name: 'HDFC Bank',
    principal_amount: 1200000,
    outstanding_balance: 540000,
    emi_amount: 22800,
    interest_rate: 7.9,
    tenure_months: 60,
    emi_due_day: 5,
    start_date: '2023-08-10',
    payments_count: 36,
  },
];

export const INITIAL_SUBSCRIPTIONS: SubscriptionItem[] = [
  { id: 'sub-1', name: 'Netflix 4K Ultra HD Premium', category: 'Entertainment', amount: 649, billing_cycle: 'Monthly', next_billing_date: '2026-09-03', is_active: true },
  { id: 'sub-2', name: 'Spotify Duo Family Plan', category: 'Music', amount: 149, billing_cycle: 'Monthly', next_billing_date: '2026-09-11', is_active: true },
  { id: 'sub-3', name: 'Google One 2TB Cloud Storage', category: 'Cloud & Storage', amount: 6500, billing_cycle: 'Yearly', next_billing_date: '2026-12-15', is_active: true },
  { id: 'sub-4', name: 'Amazon Prime Annual Pass', category: 'Entertainment', amount: 1499, billing_cycle: 'Yearly', next_billing_date: '2026-11-20', is_active: true },
  { id: 'sub-5', name: 'ChatGPT Plus Professional', category: 'Productivity', amount: 1999, billing_cycle: 'Monthly', next_billing_date: '2026-09-08', is_active: true },
];

export const INITIAL_MAINTENANCE: MaintenanceTask[] = [
  {
    id: 'maint-1',
    title: 'Master Bedroom Inverter AC Foam Cleaning',
    category: 'Air Conditioner',
    frequency: 'Every 6 Months',
    last_service_date: '2026-03-10',
    next_due_date: '2026-09-10',
    estimated_cost: 950,
    technician_contact: 'UrbanCo AC Master (+91 98401 23456)',
    is_completed: false,
  },
  {
    id: 'maint-2',
    title: 'Aquaguard RO Sediment & Carbon Filter Replacement',
    category: 'Water Purifier',
    frequency: 'Every 6 Months',
    last_service_date: '2026-04-01',
    next_due_date: '2026-10-01',
    estimated_cost: 1850,
    technician_contact: 'Eureka Forbes Care (1800 266 1177)',
    is_completed: false,
  },
  {
    id: 'maint-3',
    title: 'Car Periodic Oil Change & Wheel Alignment',
    category: 'Vehicle Service',
    frequency: 'Every 6 Months',
    last_service_date: '2026-02-15',
    next_due_date: '2026-08-15',
    estimated_cost: 4500,
    technician_contact: 'Authorized Service Center (Chennai)',
    is_completed: false,
  },
];

export const INITIAL_NOTES: QuickNote[] = [
  {
    id: 'note-1',
    title: '📌 Electrician & Plumber Emergency Contacts',
    content: '1. Muthu Electrician: +91 94441 55667\n2. Senthil Plumber: +91 98842 11223\n3. Society Maintenance Manager: Room #102',
    color: 'amber',
    is_pinned: true,
    updated_at: '2026-08-28',
    tags: ['Emergency', 'Contacts', 'Home'],
  },
  {
    id: 'note-2',
    title: '💡 Diwali Home Renovation & Painting Checklist',
    content: '- Paint living room accent wall with Warm Terracotta\n- Replace hallway LED spotlights with 3000K warm lights\n- Deep polish teak dining table',
    color: 'emerald',
    is_pinned: true,
    updated_at: '2026-08-26',
    tags: ['Renovation', 'Diwali', 'Budget'],
  },
  {
    id: 'note-3',
    title: '🚗 Car Insurance Claim Documents Checklist',
    content: 'Keep ready: RC Copy, Driving License, Policy Document, FIR/Incident Photos if applicable.',
    color: 'sky',
    is_pinned: false,
    updated_at: '2026-08-20',
    tags: ['Insurance', 'Car'],
  },
];

export const INITIAL_DOCUMENTS: DocumentRecord[] = [
  { id: 'doc-1', title: 'Apartment Sale Deed & Title Registration', category: 'Property / Rental Deed', document_number: 'TN-CH-2021-8849', expiry_date: 'Permanent', file_size: '4.2 MB', notes: 'Original kept in bank safe deposit box' },
  { id: 'doc-2', title: 'Family Floater Health Insurance Policy 2026-27', category: 'Insurance Policy', document_number: 'POL-HDFC-992140', expiry_date: '2027-10-01', file_size: '1.8 MB', notes: 'Cashless TPA Card #9921' },
  { id: 'doc-3', title: 'Vehicle Comprehensive Motor Policy & PUC', category: 'Vehicle RC / PUC', document_number: 'TN-09-CK-4491', expiry_date: '2027-04-14', file_size: '850 KB', notes: 'Renew before April 2027' },
  { id: 'doc-4', title: 'Passport & Identity Records (Family)', category: 'Identity (Aadhaar/PAN/Passport)', document_number: 'M8492018', expiry_date: '2032-06-20', file_size: '2.5 MB', notes: 'All family KYC updated' },
];

export const INITIAL_FAMILY: FamilyMember[] = [
  { id: 'fam-1', name: 'Murali Palanisamy (Primary)', relation: 'Self', monthly_contribution: 85000, avatar_color: '#0d9488' },
  { id: 'fam-2', name: 'Priya Murali', relation: 'Spouse', monthly_contribution: 65000, avatar_color: '#8b5cf6' },
  { id: 'fam-3', name: 'Aarav (Child)', relation: 'Child', monthly_contribution: 0, avatar_color: '#f59e0b' },
];
