import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export type Role = 'ADMIN' | 'VIEWER';
export type Theme = 'light' | 'dark';

interface AppState {
  transactions: Transaction[];
  role: Role;
  theme: Theme;
  
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, updatedTx: Partial<Omit<Transaction, 'id'>>) => void;
  deleteTransaction: (id: string) => void;
  setRole: (role: Role) => void;
  toggleTheme: () => void;
}

// Ensure unique IDs using a simple counter or Math.random if crypto is unavailable in the environment
const generateId = () => {
    return typeof crypto !== 'undefined' && crypto.randomUUID 
      ? crypto.randomUUID() 
      : Math.random().toString(36).substring(2, 9);
};

const mockTransactions: Transaction[] = [
  { id: generateId(), date: '2023-10-01', amount: 3000, category: 'Salary', type: 'income', description: 'October Salary' },
  { id: generateId(), date: '2023-10-02', amount: 50, category: 'Food', type: 'expense', description: 'Groceries' },
  { id: generateId(), date: '2023-10-05', amount: 120, category: 'Utilities', type: 'expense', description: 'Electricity Bill' },
  { id: generateId(), date: '2023-10-10', amount: 200, category: 'Transport', type: 'expense', description: 'Gas and commute' },
  { id: generateId(), date: '2023-10-15', amount: 500, category: 'Freelance', type: 'income', description: 'Web project' },
];

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      transactions: mockTransactions,
      role: 'ADMIN',
      theme: 'light',
      
      addTransaction: (tx) => set((state) => ({
        transactions: [{ ...tx, id: generateId() }, ...state.transactions]
      })),
      
      editTransaction: (id, updatedTx) => set((state) => ({
        transactions: state.transactions.map((tx) => 
          tx.id === id ? { ...tx, ...updatedTx } : tx
        )
      })),
      
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((tx) => tx.id !== id)
      })),
      
      setRole: (role) => set({ role }),
      
      toggleTheme: () => set((state) => ({
        theme: state.theme === 'light' ? 'dark' : 'light'
      })),
    }),
    {
      name: 'finance-dashboard-storage',
    }
  )
);
