import { Moon, Sun, Bell, UserIcon } from 'lucide-react';
import { useStore, Role } from '../../store/useStore';
import { Button } from '../ui/Button';

export function Header() {
  const theme = useStore((state) => state.theme);
  const toggleTheme = useStore((state) => state.toggleTheme);
  const role = useStore((state) => state.role);
  const setRole = useStore((state) => state.setRole);

  return (
    <header className="h-20 px-8 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Here is your financial overview.</p>
      </div>
      
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="flex flex-col items-end mr-2">
           <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1">View As</span>
           <select
             value={role}
             onChange={(e) => setRole(e.target.value as Role)}
             className="bg-muted text-sm font-semibold rounded-lg px-3 py-1.5 border border-border focus:ring-2 focus:ring-primary cursor-pointer transition-colors"
           >
             <option value="ADMIN">Admin</option>
             <option value="VIEWER">Viewer</option>
           </select>
        </div>
        
        <Button variant="outline" size="sm" onClick={toggleTheme} className="rounded-full w-10 h-10 p-0 border-border">
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
        
        <Button variant="outline" size="sm" className="rounded-full w-10 h-10 p-0 border-border relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
        </Button>
        
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-semibold shadow-sm ml-2">
          <UserIcon className="h-5 w-5" />
        </div>
      </div>
    </header>
  );
}
