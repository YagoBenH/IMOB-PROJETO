'use client';

import React from 'react';
import { useState } from 'react';
import Link from 'next/link';
import { FaUser, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { AuthForm } from '@/components/auth/auth-form';
import { AuthButton } from '@/components/auth/auth-button';
import { ForgotPasswordModal } from '@/components/auth/forgot-password-modal';
import { useForm } from 'react-hook-form';
import { loginUser } from '@/services/login';
import {z} from 'zod';
import {zodResolver} from '@hookform/resolvers/zod';

const loginSchema = z.object({
  email: z.email("Email inválido"),
  password: z.string().min(6, { message: "Senha deve ter no mínimo 6 caracteres" }),
});
type LoginCredentials = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const form = useForm<LoginCredentials>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onChange',
  });
  const { register, handleSubmit, formState, watch } = form;
  const { errors, isValid } = formState;
  const emailValue = watch('email');
  const passwordValue = watch('password');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(data: LoginCredentials) {
    setLoading(true);
    setError('');
    const response = await loginUser(data as LoginCredentials);
    setLoading(false);

    if (!response.success) {
      setError(response.error || 'Erro ao realizar login');
      return;
    }

    window.location.href = response.data.redirectTo;
  }

  return (
    <AuthForm>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-center text-[30px] text-white mb-2">Painel Administrativo</h1>

        <div className="relative w-full h-[50px] my-8">
          <FaUser className="absolute left-[20px] top-1/2 transform -translate-y-1/2 text-[18px] text-white/80 z-10" />
          <input
            {...register('email', { required: 'E-mail é obrigatório' })}
            type="email"
            placeholder="E-mail"
            className="w-full h-full bg-transparent outline-none border border-white rounded-[12px] px-[50px] text-[16px] text-white/80 transition duration-300 placeholder-white"
          />
          {errors.email && emailValue && (
            <p className="text-white mt-2 text-sm">{String(errors.email.message)}</p>
          )}
        </div>

        <div className="relative w-full h-[50px] my-8">
          <FaLock className="absolute left-[20px] top-1/2 transform -translate-y-1/2 text-[18px] text-white/80 z-10" />
          <input
            {...register('password', { required: 'Senha é obrigatória', minLength: { value: 6, message: 'Senha deve ter no mínimo 6 caracteres' } })}
            type={showPassword ? 'text' : 'password'}
            placeholder="Senha"
            className="w-full h-full bg-transparent outline-none border border-white rounded-[12px] px-[50px] text-[16px] text-white/80 transition duration-300 placeholder-white"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-[20px] top-1/2 transform -translate-y-1/2 text-[18px] text-white/80 hover:text-white transition-colors z-10"
            aria-label={showPassword ? 'Esconder senha' : 'Mostrar senha'}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
          {errors.password && passwordValue && (
            <p className="text-white mt-2 text-sm">{String(errors.password.message)}</p>
          )}
        </div>

        <div className="text-[14.5px] my-4 mb-4 p-3">
          <button type="button" onClick={() => setShowForgotPassword(true)} className="text-white/80 font-medium hover:underline">
            Esqueceu a senha?
          </button>
        </div>

        <AuthButton type="submit" disabled={!isValid || loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </AuthButton>

        {error && <p className="text-red-500 mt-3">{error}</p>}

        <div className="text-[15px] text-center mt-5">
          <p className="text-[#111]">
            Não tem uma conta?{' '}
            <Link href="/register" className="text-white/80 font-medium hover:underline">
              Registrar
            </Link>
          </p>
        </div>
      </form>

      {showForgotPassword && <ForgotPasswordModal onClose={() => setShowForgotPassword(false)} />}
    </AuthForm>
  );
}