'use client';
import React from 'react';
import { useState, type FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuthForm } from '@/components/auth/auth-form';
import { AuthInput } from '@/components/auth/auth-input';
import { AuthButton } from '@/components/auth/auth-button';

export default function ResetPasswordPage() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const handleReset = (e: FormEvent) => {
    e.preventDefault();

    if (!token) {
      setError('Link de redefinição inválido ou expirado. Solicite um novo.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Senhas erradas.');
      return;
    }

    if (newPassword.length < 8) {
      setError('A senha deve ter no mínimo 8 caracteres com sinbolos, letras e números.');
      return;
    }

    setTimeout(() => {
      router.push('/login?message=Senha redefinida com sucesso!');
    },)
  };

  const passwordsMatch =
    newPassword && confirmPassword && newPassword === confirmPassword;

  return (
    <AuthForm>
      <form onSubmit={handleReset}>
        <h2 className="text-center text-[30px] text-[#111] mb-2">
          Redefinir Senha
        </h2>

        <AuthInput
          type="password"
          placeholder="Nova Senha"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />

        <AuthInput
          type="password"
          placeholder="Confirmar Nova Senha"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}

        <AuthButton type="submit" disabled={!passwordsMatch}>
          Redefinir Senha
        </AuthButton>
      </form>
    </AuthForm>
  );
}
