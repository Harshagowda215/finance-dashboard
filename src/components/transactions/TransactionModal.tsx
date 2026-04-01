import { useState, useEffect } from 'react';
import { useStore, Transaction } from '../../store/useStore';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingTx: Transaction | null;
}

export function TransactionModal({ isOpen, onClose, editingTx }: TransactionModalProps) {
  const addTransaction = useStore((state) => state.addTransaction);
  const editTransaction = useStore((state) => state.editTransaction);
  
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense' as 'income' | 'expense'
  });

  useEffect(() => {
    if (editingTx) {
      setFormData({
        description: editingTx.description,
        amount: editingTx.amount.toString(),
        category: editingTx.category,
        date: editingTx.date,
        type: editingTx.type,
      });
    } else {
      setFormData({
        description: '',
        amount: '',
        category: '',
        date: new Date().toISOString().split('T')[0],
        type: 'expense'
      });
    }
  }, [editingTx, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description || !formData.amount || !formData.category) return;

    const payload = {
      description: formData.description,
      amount: parseFloat(formData.amount),
      category: formData.category,
      date: formData.date,
      type: formData.type,
    };

    if (editingTx) {
      editTransaction(editingTx.id, payload);
    } else {
      addTransaction(payload);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-card border border-border rounded-2xl w-full max-w-md shadow-2xl p-6 relative animate-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-muted-foreground hover:bg-muted hover:text-foreground rounded-full transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
        
        <h2 className="text-xl font-bold mb-6 text-foreground">{editingTx ? 'Edit Transaction' : 'New Transaction'}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
             <label className="text-sm font-medium text-foreground">Type</label>
             <div className="flex gap-4 p-1 bg-muted rounded-xl">
               <label className="flex-1 text-center py-2 text-sm font-medium rounded-lg cursor-pointer transition-colors has-[:checked]:bg-background has-[:checked]:shadow-sm">
                 <input 
                   type="radio" 
                   name="type" 
                   value="expense" 
                   checked={formData.type === 'expense'} 
                   onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                   className="sr-only"
                 />
                 Expense
               </label>
               <label className="flex-1 text-center py-2 text-sm font-medium rounded-lg cursor-pointer transition-colors has-[:checked]:bg-background has-[:checked]:shadow-sm">
                 <input 
                   type="radio" 
                   name="type" 
                   value="income" 
                   checked={formData.type === 'income'} 
                   onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                   className="sr-only"
                 />
                 Income
               </label>
             </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Description</label>
            <Input 
              required
              placeholder="e.g. Groceries"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Amount</label>
              <Input 
                required
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Date</label>
              <Input 
                required
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2 pb-4">
            <label className="text-sm font-medium text-foreground">Category</label>
            <Input 
              required
              placeholder="e.g. Food"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            />
          </div>

          <Button type="submit" className="w-full h-11 text-base">
            {editingTx ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </form>
      </div>
    </div>
  );
}
