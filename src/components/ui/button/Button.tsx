import React, { type ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  ...props 
}) => {
  const baseClasses = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none rounded-lg cursor-pointer";
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-[0_0_15px_rgba(79,70,229,0.4)]",
    secondary: "bg-slate-900 text-slate-100 hover:bg-slate-800 border border-slate-800",
    success: "bg-emerald-500/20 text-emerald-400 border border-emerald-800 hover:bg-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.15)]",
    danger: "bg-rose-500/20 text-rose-400 border border-rose-800 hover:bg-rose-500/30 shadow-[0_0_20px_rgba(244,63,94,0.15)]",
    outline: "border border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-white"
  };
  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 py-2 text-sm",
    lg: "h-14 px-8 text-lg font-bold"
  };

  return (
    <button className={cn(baseClasses, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
};
