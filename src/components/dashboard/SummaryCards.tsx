import { useMemo } from 'react';
import { ArrowUpRight, ArrowDownRight, IndianRupee } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Card, CardContent } from '../ui/Card';
import { formatCurrency } from '../../utils';

export function SummaryCards() {
  const transactions = useStore((state) => state.transactions);

  const { income, expense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach((tx) => {
      if (tx.type === 'income') income += tx.amount;
      else expense += tx.amount;
    });
    return { income, expense, balance: income - expense };
  }, [transactions]);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {/* Total Balance */}
      <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground border-none">
        <CardContent className="p-6">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="text-primary-foreground/80 font-medium text-sm">Total Balance</h3>
            <IndianRupee className="h-4 w-4 text-primary-foreground/80" />
          </div>
          <div className="text-3xl font-bold tracking-tight">{formatCurrency(balance)}</div>
          <p className="text-xs text-primary-foreground/70 mt-1 font-medium">Available in all accounts</p>
        </CardContent>
      </Card>

      {/* Income */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="text-muted-foreground font-medium text-sm">Total Income</h3>
            <div className="h-8 w-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <ArrowUpRight className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <div className="text-3xl font-bold tracking-tight text-foreground">{formatCurrency(income)}</div>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 inline-flex items-center tracking-wide">
            <ArrowUpRight className="h-3 w-3 mr-1" />
            +12.5% from last month
          </p>
        </CardContent>
      </Card>

      {/* Expenses */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="text-muted-foreground font-medium text-sm">Total Expenses</h3>
             <div className="h-8 w-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <ArrowDownRight className="h-4 w-4 text-red-600 dark:text-red-400" />
            </div>
          </div>
          <div className="text-3xl font-bold tracking-tight text-foreground">{formatCurrency(expense)}</div>
           <p className="text-xs text-red-600 dark:text-red-400 font-medium mt-1 inline-flex items-center tracking-wide">
            <ArrowDownRight className="h-3 w-3 mr-1" />
            +4.2% from last month
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
