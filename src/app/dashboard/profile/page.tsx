'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Loader2, User, Mail, Phone, Building2, Calendar, BadgeCheck, Camera, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { ImageUpload } from '@/components/ImageUpload';

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    async function load() {
      if (!supabase) { router.push('/login'); return; }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(data);
      setLoading(false);
    }
    load();
  }, [router]);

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
          phone_number: profile.phone_number,
          department: profile.department,
          academic_year: profile.academic_year,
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


      {/* Avatar & ID Card Section */}
      <div className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center border-4 border-primary/20">
              <span className="text-primary font-black text-3xl">
                {profile?.first_name?.[0]}{profile?.last_name?.[0]}
              </span>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-black text-text-heading dark:text-white">{profile?.first_name} {profile?.last_name}</h2>
            <p className="text-gray-500 text-sm mt-1">{profile?.email}</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className="text-xs font-bold px-2 py-1 rounded-full bg-primary/10 text-primary">
                {profile?.role || 'student'}
              </span>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${profile?.status === 'inactive' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'}`}>
                {profile?.status || 'active'}
              </span>
              <span className="text-xs font-bold px-2 py-1 rounded-full bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300">
                ID: {profile?.student_id || 'N/A'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Form */}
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
            {[
              { id: 'first_name', label: 'First Name', icon: User },
              { id: 'last_name',  label: 'Last Name',  icon: User },
              { id: 'phone_number', label: 'Phone Number', icon: Phone },
              { id: 'department', label: 'Department', icon: Building2 },
              { id: 'academic_year', label: 'Academic Year', icon: Calendar },
            ].map(({ id, label, icon: Icon }) => (
              <div key={id} className="relative">
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">{label}</label>
                <div className="relative">
                  <Icon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={profile?.[id] || ''}
                    onChange={e => setProfile({ ...profile, [id]: e.target.value })}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-sm text-text-heading dark:text-white focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
            ))}

            {/* Read-only fields */}
            <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Email (read-only)</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={profile?.email || ''} readOnly className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-sm text-gray-500 cursor-not-allowed" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Student ID (read-only)</label>
              <div className="relative">
                <BadgeCheck className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={profile?.student_id || ''} readOnly className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-sm text-gray-500 cursor-not-allowed" />
              </div>
            </div>
          </div>

          {/* ID Card preview */}
          {profile?.id_url && (
            <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-2">Uploaded ID Card</label>
              <a href={profile.id_url} target="_blank" rel="noreferrer">
                <img src={profile.id_url} alt="ID Card" className="h-32 rounded-xl object-cover border border-gray-200 dark:border-white/10 hover:opacity-90 transition-opacity" />
              </a>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button type="submit" disabled={saving} className="flex items-center gap-2 bg-primary hover:bg-accent-hover text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-colors disabled:opacity-70">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
