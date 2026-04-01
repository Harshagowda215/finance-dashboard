import { LayoutDashboard, ReceiptText, PieChart, Settings } from 'lucide-react';
import { cn } from '../../utils';

const navItems = [
  { name: 'Overview', icon: LayoutDashboard, href: '#' },
  { name: 'Transactions', icon: ReceiptText, href: '#' },
  { name: 'Insights', icon: PieChart, href: '#' },
  { name: 'Settings', icon: Settings, href: '#' },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-border bg-card hidden md:flex flex-col h-screen sticky top-0">
      <div className="p-6 font-bold text-2xl tracking-tighter text-primary">
        FinDash<span className="text-foreground">.</span>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
           <a
            key={item.name}
            href={item.href}
            onClick={(e) => e.preventDefault()}
             className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground",
              item.name === 'Overview' && "bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary",
             )}
           >
            <item.icon className="h-5 w-5" />
             {item.name}
           </a>
        ))}
      </nav>
      <div className="p-4 m-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/30 border border-primary/20">
        <h4 className="font-semibold text-sm">Pro Plan</h4>
        <p className="text-xs text-muted-foreground mt-1 mb-3">Get advanced features</p>
        <button className="w-full bg-primary text-primary-foreground text-xs font-semibold py-2 rounded-lg hover:bg-primary/90 transition-colors">
          Upgrade Now
        </button>
      </div>
    </aside>
  );
}
