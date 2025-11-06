import * as React from 'react';
import clsx from 'clsx';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    const base = 'inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
    const variants = {
      default: 'bg-gradient-to-r from-cyanpv to-indigo-700 text-white shadow-brand hover:from-cyan-600 hover:to-indigo-800 focus:ring-cyanpv',
      outline: 'border-2 border-slate-200 text-slate-800 hover:bg-slate-50 focus:ring-cyanpv',
    } as const;
    return (
      <button ref={ref} className={clsx(base, variants[variant], className)} {...props} />
    );
  }
);
Button.displayName = 'Button';

export default Button;