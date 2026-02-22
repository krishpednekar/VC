import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  ListTodo, 
  Bookmark, 
  Settings, 
  ChevronRight,
  Command,
  Bell,
  User
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './UI';
import { motion, AnimatePresence } from 'framer-motion';
import { AIChatAssistant } from './AIChatAssistant';

const navItems = [
  { icon: LayoutDashboard, label: 'Discover', path: '/companies' },
  { icon: ListTodo, label: 'Lists', path: '/lists' },
  { icon: Bookmark, label: 'Saved', path: '/saved' },
];

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Don't show sidebar on landing page
  if (location.pathname === '/') return <>{children}</>;

  return (
    <div className="flex h-screen bg-bg overflow-hidden">
      <div className="grain" />
      
      {/* Sidebar */}
      <aside className="w-64 border-r border-border flex flex-col bg-surface/20 backdrop-blur-md">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center shadow-lg shadow-accent/20">
            <Command className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-white text-lg tracking-tight">Precision</span>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative",
                  isActive ? "text-white bg-white/5" : "text-zinc-500 hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-accent" : "group-hover:text-accent")} />
                <span className="text-sm font-medium">{item.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="active-nav"
                    className="absolute left-0 w-1 h-4 bg-accent rounded-r-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center border border-border">
              <User className="w-4 h-4 text-zinc-400 group-hover:text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Alex Rivera</p>
              <p className="text-xs text-zinc-500 truncate">Partner @ Nexus</p>
            </div>
            <Settings className="w-4 h-4 text-zinc-500 group-hover:text-white" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 border-bottom border-border flex items-center justify-between px-8 bg-bg/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-accent transition-colors" />
              <input 
                type="text" 
                placeholder="Search companies, signals, or theses..."
                className="w-full bg-white/5 border border-border rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/50 transition-all"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-zinc-800 border border-border text-[10px] text-zinc-500 font-mono">
                ⌘K
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-zinc-500 hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-bg" />
            </button>
            <div className="h-8 w-[1px] bg-border mx-2" />
            <Button size="sm" variant="outline">Feedback</Button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <AIChatAssistant />
    </div>
  );
};
