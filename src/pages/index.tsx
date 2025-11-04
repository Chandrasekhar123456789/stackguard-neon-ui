import React, { useState } from 'react';
import { Card } from '../components/ui';
import { Input } from '../components/ui';
import { Button } from '../components/ui';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { auth } from '../lib/auth';
import { useRouter } from 'next/router';

const SignInSchema = z.object({ email: z.string().email(), password: z.string().min(6) });

export default function Home() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(SignInSchema) });

  async function onSubmit(data:any) {
    try {
      if (mode === 'signin') await auth.signIn(data.email, data.password);
      else await auth.signUp(data.email, data.password);
      router.push('/config');
    } catch (err:any) { alert(err.message || 'Auth error'); }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="max-w-md w-full animate-fadeIn">
        <div className="mb-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">StackGuard</h1>
          <div className="text-sm">Dark Neon • Blue–Cyan</div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="text-sm">Email</label>
          <Input {...register('email')} placeholder="you@domain.com" className="mt-2 mb-3" />
          {errors.email?.message && (
  <div className="text-red-400 text-sm">{String(errors.email.message)}</div>
)}

          <label className="text-sm">Password</label>
          <Input {...register('password')} type="password" placeholder="Minimum 6 characters" className="mt-2 mb-3" />
          {errors.password?.message && (
  <div className="text-red-400 text-sm">{String(errors.password.message)}</div>
)}

          <div className="mt-4 flex items-center justify-between gap-4">
            <Button type="submit">{mode === 'signin' ? 'Sign In' : 'Sign Up'}</Button>
            <button type="button" onClick={() => setMode(m => m === 'signin' ? 'signup' : 'signin')} className="text-sm underline"> {mode === 'signin' ? 'Create an account' : 'Already have one? Sign in'}</button>
          </div>
        </form>
      </Card>
    </div>
  );
}
