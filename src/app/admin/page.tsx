'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Users, BookOpen, Calendar, Briefcase, FileText, Image, Award, TrendingUp } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444'];

export default function AdminPage() {
  const [stats, setStats] = useState({ users: 0, courses: 0, events: 0, projects: 0, blogs: 0, gallery: 0, certificates: 0 });
  const [registrationData, setRegistrationData] = useState<any[]>([]);
  const [roleData, setRoleData] = useState<any[]>([]);
  const [contentData, setContentData] = useState<any[]>([]);
  const [recentUsers, setRecentUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    if (!supabase) return;
    try {
      const [
        { count: users }, { count: courses }, { count: events },
        { count: projects }, { count: blogs }, { count: gallery },
        { count: certificates }, { data: profilesData }, { data: recent }
      ] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('courses').select('*', { count: 'exact', head: true }),
        supabase.from('events').select('*', { count: 'exact', head: true }),
        supabase.from('projects').select('*', { count: 'exact', head: true }),
        supabase.from('blogs').select('*', { count: 'exact', head: true }),
        supabase.from('gallery').select('*', { count: 'exact', head: true }),
        supabase.from('certificates').select('*', { count: 'exact', head: true }),
        supabase.from('profiles').select('created_at, role'),
        supabase.from('profiles').select('first_name, last_name, email, department, created_at').order('created_at', { ascending: false }).limit(5),
      ]);

      setStats({ users: users || 0, courses: courses || 0, events: events || 0, projects: projects || 0, blogs: blogs || 0, gallery: gallery || 0, certificates: certificates || 0 });
      setRecentUsers(recent || []);

      // Build monthly registration data (last 6 months)
      const monthMap: Record<string, number> = {};
      const now = new Date();
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const key = d.toLocaleString('default', { month: 'short', year: '2-digit' });
        monthMap[key] = 0;
      }
      (profilesData || []).forEach((p: any) => {
        const d = new Date(p.created_at);
        const key = d.toLocaleString('default', { month: 'short', year: '2-digit' });
        if (key in monthMap) monthMap[key]++;
      });
      setRegistrationData(Object.entries(monthMap).map(([month, count]) => ({ month, count })));

      // Role distribution
      const roles: Record<string, number> = {};
      (profilesData || []).forEach((p: any) => {
        const r = p.role || 'user';
        roles[r] = (roles[r] || 0) + 1;
      });
      setRoleData(Object.entries(roles).map(([name, value]) => ({ name, value })));

      setContentData([
        { name: 'Courses', count: courses || 0 },
        { name: 'Events', count: events || 0 },
        { name: 'Projects', count: projects || 0 },
        { name: 'Blogs', count: blogs || 0 },
        { name: 'Gallery', count: gallery || 0 },
        { name: 'Certs', count: certificates || 0 },
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const statCards = [
    { label: 'Total Users', value: stats.users, icon: Users, color: 'from-violet-500 to-purple-600' },
    { label: 'Courses', value: stats.courses, icon: BookOpen, color: 'from-blue-500 to-blue-600' },
    { label: 'Events', value: stats.events, icon: Calendar, color: 'from-amber-500 to-orange-500' },
    { label: 'Projects', value: stats.projects, icon: Briefcase, color: 'from-emerald-500 to-green-600' },
    { label: 'Blog Posts', value: stats.blogs, icon: FileText, color: 'from-rose-500 to-pink-600' },
    { label: 'Gallery', value: stats.gallery, icon: Image, color: 'from-fuchsia-500 to-purple-500' },
    { label: 'Certificates', value: stats.certificates, icon: Award, color: 'from-yellow-500 to-amber-500' },
  ];

  const chartCard = 'bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-100 dark:border-white/[0.07] p-5 shadow-sm';
  const chartTitle = 'text-sm font-bold text-text-heading dark:text-white mb-4';

  return (
    <div className="space-y-6">

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-100 dark:border-white/[0.07] p-4 shadow-sm flex flex-col gap-3">
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-md`}>
              <Icon className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-2xl font-black text-text-heading dark:text-white">{loading ? '—' : value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Area chart — registrations */}
        <div className={`${chartCard} lg:col-span-2`}>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h3 className={chartTitle}>Monthly Registrations</h3>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={registrationData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="regGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <Tooltip contentStyle={{ background: '#0A1A17', border: '1px solid #ffffff15', borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="count" stroke="#10b981" strokeWidth={2} fill="url(#regGrad)" name="New Users" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart — roles */}
        <div className={chartCard}>
          <h3 className={chartTitle}>User Roles</h3>
          {roleData.length === 0 ? (
            <div className="flex items-center justify-center h-[220px] text-gray-400 text-sm">No data</div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={roleData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {roleData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#0A1A17', border: '1px solid #ffffff15', borderRadius: 12, fontSize: 12 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bar chart — content */}
        <div className={`${chartCard} lg:col-span-2`}>
          <h3 className={chartTitle}>Content Overview</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={contentData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <Tooltip contentStyle={{ background: '#0A1A17', border: '1px solid #ffffff15', borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="count" name="Count" radius={[6, 6, 0, 0]}>
                {contentData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent users */}
        <div className={chartCard}>
          <h3 className={chartTitle}>Recent Signups</h3>
          <div className="space-y-3">
            {recentUsers.length === 0 ? (
              <p className="text-gray-400 text-sm">No users yet.</p>
            ) : recentUsers.map((u, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold text-xs">{u.first_name?.[0]}{u.last_name?.[0]}</span>
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-semibold text-text-heading dark:text-white truncate">{u.first_name} {u.last_name}</p>
                  <p className="text-xs text-gray-400 truncate">{u.department || u.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
