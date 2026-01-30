import React from 'react';
import type { ReactNode } from 'react';

interface AuthFormProps {
  children: ReactNode;
}

export function AuthForm({ children }: AuthFormProps) {
  return (
    <div
      className="flex justify-center items-center min-h-screen bg-cover bg-center"
      style={{ backgroundImage: 'url(/fundo.jpg)' }}
    >
      <div className="bg-gradient-to-br from-blue-500 to-black rounded-3xl p-6 shadow-2xl transition-all duration-300 hover:scale-105">
        {children}
      </div>
    </div>
  );
}
