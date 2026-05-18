"use client";

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import Link from 'next/link';
import { ArrowRight, Lock, Mail, User, Phone, Building2, Calendar, FileText, BadgeCheck, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { ImageUpload } from '@/components/ImageUpload';

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    studentid: '',
    department: '',
    phone: '',
    year: '',
    password: '',
    confirmpassword: '',
    id_url: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (formData.password !== formData.confirmpassword) {
      setErrorMessage('Passwords do not match.');
      setStatus('error');
      return;
    }

    if (!formData.id_url) {
      setErrorMessage('Please upload your Student/National ID image before registering.');
      setStatus('error');
      return;
    }

    if (!supabase) {
      setErrorMessage('Database connection error.');
      setStatus('error');
      return;
    }

    setStatus('loading');

    try {
      // 1. Sign up the user in Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) throw authError;

      if (authData?.user) {
        // 2. Insert into profiles table
        const { error: profileError } = await supabase
          .from('profiles')
          .insert([
            {
              id: authData.user.id,
              first_name: formData.firstname,
              last_name: formData.lastname,
              email: formData.email,
              phone_number: formData.phone,
              department: formData.department,
              academic_year: formData.year,
              student_id: formData.studentid,
              id_url: formData.id_url || null,
              role: 'user'
            }
          ]);

        if (profileError) {
          console.error("Profile insertion error:", profileError);
          setErrorMessage(`Profile insertion error: ${profileError.message || JSON.stringify(profileError)}`);
          setStatus('error');
          return;
        }
      }

      setStatus('success');
      setTimeout(() => {
        router.push('/login');
      }, 3000);

    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Failed to register. Please try again.");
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
            className="absolute inset-0 w-full h-full object-cover opacity-80 block dark:hidden"
          />
          <img 
            src="/auth-dark.jpg" 
            alt="Techtonic Tribe Auth Dark" 
            className="absolute inset-0 w-full h-full object-cover opacity-80 hidden dark:block"
          />
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-16 bg-white dark:bg-background h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="w-full max-w-xl mx-auto min-h-full flex flex-col justify-center space-y-8 relative z-10 py-10">
            {/* Ambient glows behind the form */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 translate-x-[20%] translate-y-[-20%]"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary dark:bg-[#1A4A40]/30 rounded-full blur-3xl -z-10 translate-x-[-20%] translate-y-[20%]"></div>

            {status === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 flex items-center gap-3 text-green-700 dark:text-green-400">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <p className="font-medium text-sm">Account created successfully! Redirecting to login...</p>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex items-center gap-3 text-red-700 dark:text-red-400">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="font-medium text-sm">{errorMessage}</p>
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSignup}>
              
              {/* Row 1: First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                    <User className="w-5 h-5" />
                  </div>
                  <input 
                    type="text" 
                    id="firstname" 
                    value={formData.firstname}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium text-sm"
                  />
                  <label htmlFor="firstname" className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold text-sm">
                    First Name
                  </label>
                </div>

                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                    <User className="w-5 h-5" />
                  </div>
                  <input 
                    type="text" 
                    id="lastname"
                    value={formData.lastname}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium text-sm"
                  />
                  <label htmlFor="lastname" className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold text-sm">
                    Last Name
                  </label>
                </div>
              </div>

              {/* Row 2: Email & ID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input 
                    type="email" 
                    id="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium text-sm"
                  />
                  <label htmlFor="email" className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold text-sm">
                    Email Address
                  </label>
                </div>

                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                    <BadgeCheck className="w-5 h-5" />
                  </div>
                  <input 
                    type="text" 
                    id="studentid" 
                    value={formData.studentid}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium text-sm"
                  />
                  <label htmlFor="studentid" className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold text-sm">
                    ID Number
                  </label>
                </div>
              </div>

              {/* Row 3: Department & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <input 
                    type="text" 
                    id="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium text-sm"
                  />
                  <label htmlFor="department" className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold text-sm">
                    Department
                  </label>
                </div>

                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <input 
                    type="tel" 
                    id="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium text-sm"
                  />
                  <label htmlFor="phone" className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold text-sm">
                    Phone Number
                  </label>
                </div>
              </div>

              {/* Row 4: Year & Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <input 
                    type="text" 
                    id="year" 
                    value={formData.year}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-4 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium text-sm"
                  />
                  <label htmlFor="year" className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold text-sm">
                    Year (e.g. 2nd Year)
                  </label>
                </div>

                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    id="password" 
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-12 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium text-sm"
                  />
                  <label htmlFor="password" className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold text-sm">
                    Password
                  </label>
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-primary transition-colors">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Row 5: Confirm Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-body/50 dark:text-gray-500 group-focus-within:text-primary transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input 
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmpassword" 
                    value={formData.confirmpassword}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-10 pr-12 py-3 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors font-medium text-sm"
                  />
                  <label htmlFor="confirmpassword" className="absolute left-10 top-3 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold text-sm">
                    Confirm Password
                  </label>
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-primary transition-colors">
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* ID Card Upload - Required */}
              <div className="relative group flex flex-col gap-2 pt-2">
                <label className="text-sm font-semibold text-text-heading dark:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  Upload Student ID Card
                  <span className="text-red-500 text-xs font-bold">* Required</span>
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Upload a clear photo of your Student ID or National ID. This is required for verification.
                </p>
                <div className={`bg-gray-50 dark:bg-white/5 rounded-xl border-2 p-4 transition-colors ${
                  formData.id_url ? 'border-green-400 dark:border-green-500' : 'border-dashed border-gray-300 dark:border-white/20'
                }`}>
                  <ImageUpload 
                    value={formData.id_url} 
                    onChange={(url) => setFormData(prev => ({ ...prev, id_url: url }))} 
                  />
                  {formData.id_url && (
                    <p className="text-xs text-green-600 dark:text-green-400 font-bold mt-2 flex items-center gap-1">
                      ✓ ID uploaded successfully
                    </p>
                  )}
                </div>
              </div>

              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-4 mt-8 flex items-center justify-center gap-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold transition-all duration-300 group hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {status === 'loading' ? 'Registering...' : 'Register'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </form>

            <div className="text-center pt-6 border-t border-gray-100 dark:border-white/5">
              <p className="text-text-body dark:text-gray-400 font-medium">
                Already have an account?{' '}
                <Link href="/login" className="text-primary font-bold hover:text-accent-hover transition-colors">
                  Sign in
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
