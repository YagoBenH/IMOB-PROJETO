'use client';

import React from 'react';
import { useState, type FormEvent } from 'react';
import { AuthInput } from './auth-input';
import { AuthButton } from './auth-button';

interface ForgotPasswordModalProps {
  onClose: () => void;
}

export function ForgotPasswordModal({ onClose }: ForgotPasswordModalProps) {
  const [email, setEmail] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const validateEmail = (value: string) =>
      /^\S+@\S+\.\S+$/.test(value.trim());

    if (!validateEmail(email)) {
      setError('Por favor insira um e-mail válido.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage('Um link para redefinir sua senha foi enviado para seu e-mail.');
    }, 800);
  };

  return (
    <div
      className="fixed inset-0 bg-black/15 rounded-[10px] flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="w-[90%] max-w-[520px] bg-white backdrop-blur-[6px] border border-gray-200 p-8 rounded-[14px] text-center shadow-[0_10px_30px_rgba(0,0,0,0.12)] relative z-10"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="fp-title"
      >
        <button
          className="absolute top-4 right-4 text-[#111] font-bold hover:opacity-70 transition-opacity"
          onClick={onClose}
          aria-label="fechar"
        >
          ✕
        </button>

        <h2 id="fp-title" className="text-center text-[26px] text-[#111] mb-4 font-semibold">
          Redefinir senha
        </h2>

        {successMessage ? (
          <p role="status" aria-live="polite" className="text-green-600 leading-relaxed">
            {successMessage}
          </p>
        ) : (
          <form onSubmit={handleSend}>
            <label htmlFor="forgot-email" className="sr-only">
              Endereço de e-mail
            </label>
            <AuthInput
              id="forgot-email"
              name="email"
              type="email"
              placeholder="Seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="text-[#111] placeholder-[#6b7280] border-[#e5e7eb]"
            />

            {error && (
              <p role="alert" aria-live="assertive" className="text-red-500 mt-[-6px] mb-3">
                {error}
              </p>
            )}

            <AuthButton
              type="submit"
              disabled={!email || isLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isLoading ? 'Enviando...' : 'Enviar'}
            </AuthButton>
          </form>
        )}
      </div>
    </div>
  );
}
