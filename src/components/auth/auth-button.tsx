import React from 'react';
import type { ReactNode, ButtonHTMLAttributes } from 'react';

interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}

export function AuthButton({ children, disabled, className = '', ...props }: AuthButtonProps) {
  const classes = `w-full h-[50px] rounded-[40px] font-semibold text-white shadow-lg transition-all duration-300 bg-gradient-to-r from-black/20 to-white/50 hover:opacity-90 hover:scale-[1.02]
   ${disabled ? 'opacity-50 cursor-not-allowed' : ''
  } ${className}`.trim();

  return (
    <button {...props} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
