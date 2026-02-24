import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Users, UserPlus, LayoutDashboard } from 'lucide-react';
import { cn } from '../utils';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/candidates', label: 'Candidates', icon: Users },
    { path: '/register', label: 'Register', icon: UserPlus },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#1a1a1a] font-sans">
      <header className="bg-white border-b border-black/5 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <Users className="text-white w-5 h-5" />
              </div>
              <span className="font-semibold text-lg tracking-tight">TalentFlow</span>
            </div>
            <nav className="hidden md:flex gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2",
                    location.pathname === item.path
                      ? "bg-black text-white"
                      : "text-muted hover:bg-black/5"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="border-t border-black/5 bg-white py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted">
          &copy; 2026 TalentFlow Candidate Management System. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
