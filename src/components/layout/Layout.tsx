import { useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useStore } from '../../store/useStore';

export function Layout({ children }: { children: React.ReactNode }) {
  const theme = useStore((state) => state.theme);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  // Set the default background color explicitly to make it look premium
  return (
    <div className="flex min-h-screen bg-muted/30 text-foreground transition-colors duration-300">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen relative">
        <Header />
        <main className="flex-1 p-6 sm:p-8 overflow-x-hidden">
          <div className="max-w-6xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
