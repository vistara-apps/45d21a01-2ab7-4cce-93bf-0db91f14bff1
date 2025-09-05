'use client';

import { ReactNode } from 'react';
import { Brain, Settings2, BookOpen, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: ReactNode;
  activeTab?: 'dreams' | 'patterns' | 'settings';
  onTabChange?: (tab: 'dreams' | 'patterns' | 'settings') => void;
}

export function AppShell({ children, activeTab = 'dreams', onTabChange }: AppShellProps) {
  const tabs = [
    { id: 'dreams' as const, label: 'Dreams', icon: BookOpen },
    { id: 'patterns' as const, label: 'Patterns', icon: TrendingUp },
    { id: 'settings' as const, label: 'Settings', icon: Settings2 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-surface/20 to-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-gray-700/50">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="p-2 bg-gradient-to-r from-primary to-accent rounded-lg">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-text-primary">Dream Weaver</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-card border-t border-gray-700/50">
        <div className="max-w-lg mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange?.(tab.id)}
                  className={cn(
                    'flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-200',
                    isActive 
                      ? 'text-primary bg-primary/10' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
