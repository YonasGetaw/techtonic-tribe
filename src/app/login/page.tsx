"use client";

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import Link from 'next/link';
import { ArrowRight, Lock, UserCircle, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    setStatus('loading');

    // 1. Check if trying to login with hardcoded Admin credentials
    const { loginAdmin } = await import('@/app/actions/auth');
    const adminRes = await loginAdmin(identifier, password);
    
    if (adminRes.success) {
      setStatus('success');
      setTimeout(() => {
        router.push('/admin');
      }, 1000);
      return;
    }

    // 2. Otherwise, attempt normal Supabase User login
    if (!supabase) {
      setErrorMessage("Database connection error.");
      setStatus('error');
      return;
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: identifier,
        password: password,
      });

      if (error) throw error;

      setStatus('success');
      setTimeout(() => {
        router.push('/dashboard');
      }, 1000);

    } catch (err: any) {
      console.error(err);
      
      if (err.message?.includes('Email not confirmed')) {
        setErrorMessage('Your email has not been confirmed yet. Check your inbox for a confirmation email, or ask your admin to disable "Confirm email" in Supabase → Authentication → Settings.');
      } else if (err.message?.includes('Invalid login credentials')) {
        setErrorMessage('Login failed: invalid email or password. If you just registered, your email may need to be confirmed first — check your inbox, or ask the admin to disable email confirmation in Supabase.');
      } else {
        setErrorMessage(err.message || 'Login failed. Please try again.');
      }
      
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden selection:bg-primary/30 flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex pt-20">
        
        {/* Left Side - Image */}
        <div className="hidden lg:block lg:w-1/2 relative bg-[#011C16] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white dark:to-background z-10 w-24 right-0 left-auto"></div>
          <img 
            src="/auth-light.jpg" 
            alt="Techtonic Tribe Auth" 
            className="absolute inset-0 w-full h-full object-cover opacity-90 block dark:hidden"
          />
          <img 
            src="/auth-dark.jpg" 
            alt="Techtonic Tribe Auth Dark" 
            className="absolute inset-0 w-full h-full object-cover opacity-90 hidden dark:block"
          />
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-white dark:bg-background">
          <div className="w-full max-w-md space-y-8 relative z-10">
            {/* Ambient glows behind the form */}
            <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 translate-x-[-20%] translate-y-[-50%]"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary dark:bg-[#1A4A40]/30 rounded-full blur-3xl -z-10 translate-x-[20%] translate-y-[20%]"></div>

            {status === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 flex items-center gap-3 text-green-700 dark:text-green-400">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <p className="font-medium text-sm">Login successful! Redirecting...</p>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex items-center gap-3 text-red-700 dark:text-red-400">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="font-medium text-sm">{errorMessage}</p>
              </div>
            )}

            <form className="space-y-8" onSubmit={handleLogin}>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                  <UserCircle className="w-5 h-5" />
                </div>
                <input 
                  type="email" 
                  id="identifier"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium"
                />
                <label htmlFor="identifier" className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold">
                  Email Address
                </label>
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input 
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-12 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium"
                />
                <label htmlFor="password" className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              <div className="flex justify-end mt-2">
                <Link href="/forgot-password" className="text-sm font-semibold text-primary hover:text-accent-hover transition-colors">
                  Forgot Password?
                </Link>
              </div>

              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-4 mt-8 flex items-center justify-center gap-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold transition-all duration-300 group hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {status === 'loading' ? 'Signing In...' : 'Sign In'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </form>

            <div className="text-center pt-6 border-t border-gray-100 dark:border-white/5">
              <p className="text-text-body dark:text-gray-400 font-medium">
                Don't have an account?{' '}
                <Link href="/signup" className="text-primary font-bold hover:text-accent-hover transition-colors">
                  Create one now
                </Link>
              </p>
            </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
