import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { useStore } from '../../store/useStore';
import { format, parseISO, compareAsc } from 'date-fns';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#ef4444'];

export function DashboardCharts() {
  const transactions = useStore((state) => state.transactions);

  // Prepare line chart data
  const lineChartData = useMemo(() => {
    const daily: Record<string, { income: number; expense: number }> = {};
    
    // Sort transactions by date
    const sorted = [...transactions].sort((a, b) => 
      compareAsc(parseISO(a.date), parseISO(b.date))
    );

    sorted.forEach(tx => {
      const date = format(parseISO(tx.date), 'MMM dd');
      if (!daily[date]) {
        daily[date] = { income: 0, expense: 0 };
      }
      if (tx.type === 'income') daily[date].income += tx.amount;
      else daily[date].expense += tx.amount;
    });

    return Object.keys(daily).map(date => ({
      name: date,
      income: daily[date].income,
      expense: daily[date].expense,
    }));
  }, [transactions]);

  // Prepare pie chart data
  const pieChartData = useMemo(() => {
    const categories: Record<string, number> = {};
    const expenses = transactions.filter(tx => tx.type === 'expense');

    expenses.forEach(tx => {
      categories[tx.category] = (categories[tx.category] || 0) + tx.amount;
    });

    return Object.keys(categories)
      .map(name => ({ name, value: categories[name] }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  // Tooltips
  const CustomTooltipLine = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border p-3 rounded-lg shadow-xl ring-1 ring-border">
          <p className="font-semibold text-sm mb-2 text-foreground">{label}</p>
          <div className="space-y-1.5">
            <p className="text-emerald-500 text-xs font-semibold flex justify-between gap-4">
              <span>Income</span> <span>₹{payload[0]?.value}</span>
            </p>
            <p className="text-red-500 text-xs font-semibold flex justify-between gap-4">
              <span>Expense</span> <span>₹{payload[1]?.value}</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };
  
  const CustomTooltipPie = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border p-2 rounded-lg shadow-xl ring-1 ring-border min-w-32">
          <p className="font-semibold text-sm text-foreground mb-1">{payload[0].name}</p>
          <p className="text-muted-foreground text-xs font-medium">₹{payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
      <Card className="col-span-4 flex flex-col">
        <CardHeader>
          <CardTitle>Cash Flow</CardTitle>
        </CardHeader>
        <CardContent className="h-[320px] pb-6 flex-1">
          {lineChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineChartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.6} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12, fontWeight: 500 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12, fontWeight: 500 }}
                  tickFormatter={(value) => `₹${value}`}
                  dx={-10}
                />
                <Tooltip content={<CustomTooltipLine />} cursor={{ stroke: 'var(--border)', strokeWidth: 1, strokeDasharray: '3 3' }} />
                <Line 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#10b981" 
                  strokeWidth={3} 
                  dot={false}
                  activeDot={{ r: 6, fill: '#10b981', stroke: 'var(--background)', strokeWidth: 2 }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="expense" 
                  stroke="#ef4444" 
                  strokeWidth={3} 
                  dot={false}
                  activeDot={{ r: 6, fill: '#ef4444', stroke: 'var(--background)', strokeWidth: 2 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full flex items-center justify-center text-muted-foreground text-sm font-medium">
               No data available
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="col-span-3 flex flex-col">
        <CardHeader>
          <CardTitle>Spending by Category</CardTitle>
        </CardHeader>
        <CardContent className="h-[320px] pb-6 flex-1">
          {pieChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="45%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="var(--background)"
                  strokeWidth={2}
                >
                  {pieChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltipPie />} />
                <Legend 
                  verticalAlign="bottom" 
                  height={50} 
                  iconSize={10} 
                  iconType="circle"
                  wrapperStyle={{ fontSize: '13px', fontWeight: 500, color: 'var(--foreground)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
             <div className="h-full w-full flex items-center justify-center text-muted-foreground text-sm font-medium">
               No expense data yet
             </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
