'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface InsightCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  variant?: 'default' | 'pattern';
  className?: string;
}

export function InsightCard({ 
  title, 
  value, 
  subtitle, 
  icon, 
  variant = 'default',
  className 
}: InsightCardProps) {
  return (
    <div className={cn(
      'metric-card',
      variant === 'pattern' && 'bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20',
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            {icon && <div className="text-accent">{icon}</div>}
            <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
          </div>
          
          <div className="text-2xl font-bold text-text-primary mb-1">
            {value}
          </div>
          
          {subtitle && (
            <p className="text-xs text-text-secondary">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
