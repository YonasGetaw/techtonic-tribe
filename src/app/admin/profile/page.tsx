'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, User, Mail, Save, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    async function load() {
      if (!supabase) return;
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(data || { email: user.email });
      setLoading(false);
    }
    load();
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase || !profile) return;
    setSaving(true);
    setStatus('idle');
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          first_name: profile.first_name,
          last_name: profile.last_name,
        })
        .eq('id', profile.id);
      if (error) throw error;
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    } catch {
      setStatus('error');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-text-heading dark:text-white">Admin Profile</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your admin account details</p>
      </div>

      <div className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center border-4 border-primary/20 shadow-lg">
              <span className="text-white font-black text-3xl">
                {profile?.first_name?.[0]}{profile?.last_name?.[0] || 'A'}
              </span>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-black text-text-heading dark:text-white">{profile?.first_name || 'Admin'} {profile?.last_name || 'User'}</h2>
            <p className="text-gray-500 text-sm mt-1">{profile?.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs font-bold px-2 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 uppercase tracking-wide">
                {profile?.role || 'Administrator'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 p-6 shadow-sm">
        <h3 className="font-bold text-text-heading dark:text-white mb-5">Edit Information</h3>

        {status === 'success' && (
          <div className="mb-4 flex items-center gap-2 p-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-500/20 text-green-700 dark:text-green-400 text-sm font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" /> Profile updated successfully!
          </div>
        )}
        {status === 'error' && (
          <div className="mb-4 flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-500/20 text-red-700 dark:text-red-400 text-sm font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" /> Failed to update profile.
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">First Name</label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={profile?.first_name || ''}
                  onChange={e => setProfile({ ...profile, first_name: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-sm text-text-heading dark:text-white focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Last Name</label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={profile?.last_name || ''}
                  onChange={e => setProfile({ ...profile, last_name: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-sm text-text-heading dark:text-white focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Email (read-only)</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={profile?.email || ''} readOnly className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-sm text-gray-500 cursor-not-allowed" />
              </div>
              <p className="text-xs text-gray-400 mt-1.5 ml-1">To change your email or password, please use the Supabase dashboard.</p>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button type="submit" disabled={saving} className="flex items-center gap-2 bg-primary hover:bg-accent-hover text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-colors disabled:opacity-70">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
