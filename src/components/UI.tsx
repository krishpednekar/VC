import React from 'react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-accent text-white hover:bg-accent/90 shadow-[0_0_20px_rgba(99,102,241,0.2)]',
      secondary: 'bg-white/10 text-white hover:bg-white/20 border border-white/10',
      ghost: 'bg-transparent text-zinc-400 hover:text-white hover:bg-white/5',
      outline: 'bg-transparent border border-border text-white hover:bg-white/5',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          'inline-flex items-center justify-center rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-accent/50 disabled:opacity-50 disabled:cursor-not-allowed',
          variants[variant],
          sizes[size],
          className
        )}
        disabled={isLoading}
        {...(props as any)}
      >
        {isLoading ? (
          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
        ) : null}
        {children}
      </motion.button>
    );
  }
);

export const Card = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn('glass-panel p-6', className)}>
    {children}
  </div>
);

export const Badge = ({ children, className, variant = 'primary' }: { children: React.ReactNode; className?: string; variant?: 'primary' | 'outline' }) => {
  const variants = {
    primary: 'bg-accent/10 text-accent border-accent/20',
    outline: 'bg-transparent text-zinc-500 border-border',
  };
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border', variants[variant], className)}>
      {children}
    </span>
  );
};

export const Skeleton = ({ className }: { className?: string }) => (
  <div className={cn('animate-pulse bg-white/5 rounded-xl', className)} />
);
