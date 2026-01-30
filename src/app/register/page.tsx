'use client';

import React from 'react';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AuthForm } from '@/components/auth/auth-form';
import { AuthInput } from '@/components/auth/auth-input';
import { AuthButton } from '@/components/auth/auth-button';

interface User {
  name: string;
  email: string;
  password: string;
}

const users: User[] = [];

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const validatePassword = (password: string) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Senhas erradas');
      return;
    }

    if (!validatePassword(password)) {
      setError('Senha tem que ter 8 caracteres, símbolos, letras e numeros ');
      return;
    }

    if (users.some((user) => user.email === email)) {
      setError('Este e-mail já está existe');
      return;
    }

    users.push({ name, email, password });
    setSuccess('Cadastro realizado com sucesso!');

    setTimeout(() => {
      router.push('/login');
    }, 1500);
  };

  const isFormValid = name && email && password && confirmPassword;

  return (
    <AuthForm>
      <form onSubmit={handleSubmit}>
        <h1 className="text-center text-[30px] text-white mb-2">
          Crie sua conta
        </h1>

        <AuthInput
          type="text"
          placeholder="Nome Completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <AuthInput
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <AuthInput
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <AuthInput
          type="password"
          placeholder="Confirme sua senha"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <AuthButton type="submit" disabled={!isFormValid}>
          Cadastrar
        </AuthButton>

        {error && <p className="text-red-500 mt-3 text-sm">{error}</p>}
        {success && <p className="text-green-600 mt-3 text-sm">{success}</p>}

        <div className="text-[15px] text-center mt-5">
          <p className="text-[#111]">
            Já tem uma conta?{' '}
            <Link
              href="/login"
              className="text-white font-medium hover:underline"
            >
              Fazer login
            </Link>
          </p>
        </div>
      </form>
    </AuthForm>
  );
}
