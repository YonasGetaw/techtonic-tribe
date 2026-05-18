'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Loader2, BookOpen, Calendar, FolderKanban, User, Bell, Award, Image as ImageIcon, FileText, Settings } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function DashboardOverview() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState({ courses: 0, events: 0, projects: 0, gallery: 0, blogs: 0 });
  const [recentCourses, setRecentCourses] = useState<any[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!supabase) { router.push('/login'); return; }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }

      const [
        profileRes, 
        recentCoursesRes, 
        upcomingEventsRes, 
        coursesCount, 
        eventsCount, 
        projectsCount,
        galleryCount,
        blogsCount
      ] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).single(),
        supabase.from('courses').select('*').order('created_at', { ascending: false }).limit(3),
        supabase.from('events').select('*').gte('date', new Date().toISOString()).order('date').limit(3),
        supabase.from('courses').select('id', { count: 'exact', head: true }),
        supabase.from('events').select('id', { count: 'exact', head: true }),
        supabase.from('projects').select('id', { count: 'exact', head: true }),
        supabase.from('gallery').select('id', { count: 'exact', head: true }),
        supabase.from('blogs').select('id', { count: 'exact', head: true }),
      ]);

      setProfile(profileRes.data);
      setRecentCourses(recentCoursesRes.data || []);
      setUpcomingEvents(upcomingEventsRes.data || []);
      
      setStats({
        courses: coursesCount.count || 0,
        events: eventsCount.count || 0,
        projects: projectsCount.count || 0,
        gallery: galleryCount.count || 0,
        blogs: blogsCount.count || 0,
      });
      setLoading(false);
    }
    load();
  }, [router]);

  if (loading) {
    return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  const isInstructor = profile?.role === 'instructor';

  const studentStatCards = [
    { label: 'Courses Available', value: stats.courses, icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-500/10', href: '/dashboard/courses' },
    { label: 'Upcoming Events',  value: stats.events,   icon: Calendar,    color: 'text-amber-500', bg: 'bg-amber-500/10', href: '/dashboard/events' },
    { label: 'Projects',         value: stats.projects, icon: FolderKanban,color: 'text-emerald-500',bg: 'bg-emerald-500/10',href: '/dashboard/projects' },
    { label: 'Academic Year',    value: profile?.academic_year || '—', icon: Award, color: 'text-primary', bg: 'bg-primary/10', href: '/dashboard/profile' },
  ];

  const instructorStatCards = [
    { label: 'Total Courses',    value: stats.courses, icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-500/10', href: '/dashboard/courses' },
    { label: 'Total Events',     value: stats.events,   icon: Calendar,    color: 'text-amber-500', bg: 'bg-amber-500/10', href: '/dashboard/events' },
    { label: 'Gallery Items',    value: stats.gallery,  icon: ImageIcon, color: 'text-purple-500',bg: 'bg-purple-500/10',href: '/dashboard/gallery' },
    { label: 'Blog Posts',       value: stats.blogs,    icon: FileText, color: 'text-emerald-500', bg: 'bg-emerald-500/10', href: '/dashboard/blog' },
  ];

  const activeCards = isInstructor ? instructorStatCards : studentStatCards;

  return (
    <div className="space-y-8">
      {/* Greeting */}
      {!isInstructor && (
        <div className="relative overflow-hidden bg-gradient-to-r from-primary to-emerald-700 rounded-2xl p-6 md:p-8 text-white shadow-xl">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          <div className="relative z-10">
            <p className="text-white/70 text-sm font-medium mb-1">Welcome back 👋</p>
            <h1 className="text-2xl md:text-3xl font-black mb-2">{profile?.first_name} {profile?.last_name}</h1>
            <p className="text-white/80 text-sm">{profile?.department} · {profile?.academic_year} · ID: {profile?.student_id}</p>
          </div>
          <div className="absolute right-6 top-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white/10 flex items-center justify-center">
            <User className="w-10 h-10 text-white/60" />
          </div>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {activeCards.map(({ label, value, icon: Icon, color, bg, href }, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Link href={href} className="block p-5 bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-md transition-all group">
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <p className="text-2xl font-black text-text-heading dark:text-white">{value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">{label}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Courses */}
        <div className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-text-heading dark:text-white text-lg">Latest Courses</h2>
            <Link href="/dashboard/courses" className="text-primary text-xs font-bold hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {recentCourses.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-4">No courses yet.</p>
            ) : recentCourses.map((c) => (
              <div key={c.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5">
                {c.image_url ? (
                  <img src={c.image_url} alt={c.title} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5 text-blue-500" />
                  </div>
                )}
                <div className="overflow-hidden flex-1">
                  <p className="text-sm font-bold text-text-heading dark:text-white truncate">{c.title}</p>
                  <p className="text-xs text-gray-500">{c.instructor} · {c.duration}</p>
                </div>
                <span className={`ml-auto shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${c.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-500'}`}>
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-text-heading dark:text-white text-lg">Upcoming Events</h2>
            <Link href="/dashboard/events" className="text-primary text-xs font-bold hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {upcomingEvents.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-4">No upcoming events.</p>
            ) : upcomingEvents.map((e) => (
              <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex flex-col items-center justify-center shrink-0">
                  <span className="text-amber-600 font-black text-sm leading-none">{new Date(e.date).getDate()}</span>
                  <span className="text-amber-500 text-[9px] font-bold uppercase">{new Date(e.date).toLocaleString('en', { month: 'short' })}</span>
                </div>
                <div className="overflow-hidden flex-1">
                  <p className="text-sm font-bold text-text-heading dark:text-white truncate">{e.title}</p>
                  <p className="text-xs text-gray-500">{e.location || 'Location TBD'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
