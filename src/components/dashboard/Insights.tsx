import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { useStore } from '../../store/useStore';
import { Lightbulb, TrendingUp, AlertTriangle } from 'lucide-react';
import { formatCurrency } from '../../utils';

export function Insights() {
  const transactions = useStore((state) => state.transactions);

  const insights = useMemo(() => {
    const expenses = transactions.filter(tx => tx.type === 'expense');
    
    // 1. Highest spending category
    const categories: Record<string, number> = {};
    expenses.forEach(tx => {
      categories[tx.category] = (categories[tx.category] || 0) + tx.amount;
    });
    
    let highestCategory = { name: 'None', amount: 0 };
    for (const [name, amount] of Object.entries(categories)) {
      if (amount > highestCategory.amount) highestCategory = { name, amount };
    }

    // 2. Total expenses vs Income
    const totalExpense = expenses.reduce((acc, tx) => acc + tx.amount, 0);
    const totalIncome = transactions.filter(tx => tx.type === 'income').reduce((acc, tx) => acc + tx.amount, 0);

    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

    return {
      highestCategory,
      savingsRate,
      highSpending: highestCategory.amount > (totalIncome * 0.4) && totalIncome > 0,
    };
  }, [transactions]);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center gap-2.5">
          <div className="p-1.5 bg-yellow-500/10 rounded-lg">
            <Lightbulb className="h-5 w-5 text-yellow-500" />
          </div>
          Smart Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 flex-1">
        <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/40 border border-border/60 transition-colors hover:bg-muted/80">
          <div className="mt-0.5 p-2 bg-primary/10 rounded-full text-primary">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground tracking-tight">Top Expense</h4>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
              You've spent <span className="font-semibold text-foreground">{formatCurrency(insights.highestCategory.amount)}</span> on <span className="font-semibold text-foreground">{insights.highestCategory.name}</span>.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 transition-colors hover:bg-emerald-50 dark:hover:bg-emerald-900/30">
          <div className="mt-0.5 p-2 bg-emerald-100 dark:bg-emerald-900/50 rounded-full text-emerald-600 dark:text-emerald-400">
            <Lightbulb className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-emerald-800 dark:text-emerald-400 tracking-tight">Savings Rate</h4>
            <p className="text-sm text-emerald-700 dark:text-emerald-500 mt-1 leading-relaxed">
              Your current savings rate is <span className="font-bold">{insights.savingsRate.toFixed(1)}%</span>.
            </p>
          </div>
        </div>

        {insights.highSpending && (
          <div className="flex items-start gap-4 p-4 rounded-xl bg-red-50/50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 transition-colors hover:bg-red-50 dark:hover:bg-red-900/30">
            <div className="mt-0.5 p-2 bg-red-100 dark:bg-red-900/50 rounded-full text-red-600 dark:text-red-400">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-red-800 dark:text-red-400 tracking-tight">Watch your spending</h4>
              <p className="text-sm text-red-700 dark:text-red-500 mt-1 leading-relaxed">
                Your top category accounts for a large portion of your income. Consider setting a budget.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
