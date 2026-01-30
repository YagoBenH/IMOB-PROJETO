import React from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
}

export function AuthInput({ icon, className = '', ...props }: AuthInputProps) {
  return (
    <div className="relative w-full h-[50px] my-8">
      <input
        {...props}
        className={`w-full h-full bg-transparent outline-none border border-white rounded-[12px] px-[40px] pr-[45px] text-[16px] text-white transition duration-300 placeholder-white ${className}`}
      />
      {icon && (
        <div className="absolute right-[25px] top-1/2 transform -translate-y-1/2 text-[18px] text-white
        ">
          {icon}
        </div>
      )}
    </div>
  );
}
