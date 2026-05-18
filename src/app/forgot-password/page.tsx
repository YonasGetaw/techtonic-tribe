'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Mail, Lock, KeyRound, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { Navbar } from '@/components/Navbar';

export default function ForgotPasswordPage() {
  const router = useRouter();
  
  // Steps: 1 = Request OTP, 2 = Verify OTP, 3 = Reset Password
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Form fields
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Step 1: Send OTP
  async function handleSendOTP(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setStatus('loading');
    setErrorMessage('');

    // First, verify the email exists in the database
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('email')
      .eq('email', email)
      .maybeSingle();

    if (profileError || !profile) {
      setErrorMessage("No account found with this email address.");
      setStatus('error');
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
      setErrorMessage(error.message);
      setStatus('error');
    } else {
      setStatus('success');
      setStep(2); // Move to OTP verification
    }
  }

  // Step 2: Verify OTP
  async function handleVerifyOTP(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setStatus('loading');
    setErrorMessage('');

    // Verify the 6-digit OTP
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: 'recovery'
    });

    if (error) {
      setErrorMessage(error.message);
      setStatus('error');
    } else {
      setStatus('success');
      setStep(3); // Move to set new password
    }
  }

  // Step 3: Set New Password
  async function handleSetNewPassword(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    
    if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords don't match.");
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    // Because verifyOtp establishes a session, we can now update the user
    const { error } = await supabase.auth.updateUser({
      password: newPassword
    });

    if (error) {
      setErrorMessage(error.message);
      setStatus('error');
    } else {
      setStatus('success');
      setTimeout(() => {
        router.push('/login');
      }, 3000);
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden selection:bg-primary/30 flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex pt-20 items-center justify-center p-6">
        <div className="w-full max-w-md bg-white dark:bg-[#0A1A17] p-8 sm:p-10 rounded-3xl shadow-xl border border-gray-200 dark:border-white/10 relative z-10">
          
          <Link href="/login" className="absolute top-6 left-6 text-gray-400 hover:text-primary transition-colors flex items-center gap-1 text-sm font-semibold">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>

          <div className="mt-8 mb-8 text-center">
            <h1 className="text-2xl font-black text-text-heading dark:text-white mb-2">
              {step === 1 && 'Reset Password'}
              {step === 2 && 'Enter Code'}
              {step === 3 && 'New Password'}
            </h1>
            <p className="text-sm font-medium text-text-body/70 dark:text-gray-400">
              {step === 1 && "Enter your email and we'll send you an OTP code to reset your password."}
              {step === 2 && `We've sent a 6-digit code to ${email}.`}
              {step === 3 && "Please create a strong new password."}
            </p>
          </div>

          {status === 'error' && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex items-start gap-3 text-red-700 dark:text-red-400">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="font-medium text-sm">{errorMessage}</p>
            </div>
          )}

          {status === 'success' && step === 3 && (
            <div className="mb-6 p-4 rounded-xl bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 flex items-center gap-3 text-green-700 dark:text-green-400">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <p className="font-medium text-sm">Password updated! Redirecting to login...</p>
            </div>
          )}

          {/* STEP 1 FORM */}
          {step === 1 && (
            <form onSubmit={handleSendOTP} className="space-y-6">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium"
                />
                <label className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold">
                  Email Address
                </label>
              </div>

              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-4 mt-8 flex items-center justify-center gap-3 rounded-xl bg-primary hover:bg-accent-hover text-white font-bold transition-all duration-300 group disabled:opacity-70"
              >
                {status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send OTP Code'}
              </button>
            </form>
          )}

          {/* STEP 2 FORM */}
          {step === 2 && (
            <form onSubmit={handleVerifyOTP} className="space-y-6">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                  <KeyRound className="w-5 h-5" />
                </div>
                <input 
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                  maxLength={6}
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-mono font-bold tracking-widest text-center"
                />
                <label className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold text-center w-full block">
                  6-Digit OTP
                </label>
              </div>

              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-4 mt-8 flex items-center justify-center gap-3 rounded-xl bg-primary hover:bg-accent-hover text-white font-bold transition-all duration-300 group disabled:opacity-70"
              >
                {status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify Code'}
              </button>
              
              <div className="text-center">
                <button type="button" onClick={() => setStep(1)} className="text-xs font-bold text-gray-500 hover:text-primary">
                  Change email or resend code
                </button>
              </div>
            </form>
          )}

          {/* STEP 3 FORM */}
          {step === 3 && (
            <form onSubmit={handleSetNewPassword} className="space-y-6">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input 
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium"
                />
                <label className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold">
                  New Password
                </label>
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input 
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium"
                />
                <label className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold">
                  Confirm Password
                </label>
              </div>

              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-4 mt-8 flex items-center justify-center gap-3 rounded-xl bg-primary hover:bg-accent-hover text-white font-bold transition-all duration-300 group disabled:opacity-70"
              >
                {status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save New Password'}
              </button>
            </form>
          )}

        </div>
      </main>
    </div>
  );
}
