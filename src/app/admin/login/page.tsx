"use client";

import { motion } from "framer-motion";
import { Lock, Mail, ArrowRight, AlertCircle } from "lucide-react";
import { useState } from "react";
import { loginAdmin } from "@/app/actions/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await loginAdmin(username, password);
      if (res.success) {
        router.push("/admin");
      } else {
        setError(res.error || "Invalid credentials");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-8 md:p-12 bg-white dark:bg-[#111827] rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-white/5 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-hover/10 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6">
          <Lock className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-black text-text-heading dark:text-white mb-2">Admin Portal</h1>
        <p className="text-text-body dark:text-gray-400 font-medium">Sign in to manage Techtonic Tribe</p>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex items-center gap-3 text-red-700 dark:text-red-400"
        >
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="font-medium text-sm">{error}</p>
        </motion.div>
      )}

      <form onSubmit={handleLogin} className="space-y-6">
        <div className="relative group">
          <div className="absolute left-0 top-2.5 text-gray-400 group-focus-within:text-primary transition-colors">
            <Mail className="w-5 h-5" />
          </div>
          <input 
            type="text" 
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder=" "
            className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-8 pr-0 py-2.5 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors"
          />
          <label htmlFor="username" className="absolute left-8 top-2.5 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 peer-focus:-left-0 peer-not-placeholder-shown:-left-0 transition-all duration-300 font-semibold">
            Email or Phone Number
          </label>
        </div>

        <div className="relative group pt-4">
          <div className="absolute left-0 top-6 text-gray-400 group-focus-within:text-primary transition-colors">
            <Lock className="w-5 h-5" />
          </div>
          <input 
            type="password" 
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder=" "
            className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 pl-8 pr-0 py-2.5 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors"
          />
          <label htmlFor="password" className="absolute left-8 top-6 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-1 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-1 peer-focus:-left-0 peer-not-placeholder-shown:-left-0 transition-all duration-300 font-semibold">
            Password
          </label>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full py-4 mt-8 flex items-center justify-center gap-3 rounded-xl bg-primary hover:bg-accent-hover text-white font-bold transition-all duration-300 group shadow-xl shadow-primary/25 hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {loading ? "Authenticating..." : "Sign In"}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </form>

      <div className="mt-8 text-center">
        <Link href="/" className="text-sm font-bold text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors">
          &larr; Back to Website
        </Link>
      </div>
    </div>
  );
}
