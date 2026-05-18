'use client';

import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { Bell, Award, BookOpen, Calendar, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export function UserNotifications() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [viewed, setViewed] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Basic implementation that pulls recent certificates, courses & events as mock notifications
    async function load() {
      if (!supabase) return;
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase.from('profiles').select('student_id').eq('id', user.id).single();

      const queries = [
        supabase.from('courses').select('*').order('created_at', { ascending: false }).limit(2),
        supabase.from('events').select('*').order('created_at', { ascending: false }).limit(2)
      ];
      if (profile?.student_id) {
        queries.push(supabase.from('certificates').select('*').eq('student_id', profile.student_id).order('created_at', { ascending: false }).limit(2));
      }

      const results = await Promise.all(queries);
      const courses = results[0].data;
      const events = results[1].data;
      const certs = results.length > 2 ? results[2].data : null;
      
      const items: any[] = [];
      if (certs) {
        certs.forEach((c: any) => items.push({
          id: `c-${c.id}`, type: 'certificate', icon: Award, color: 'text-yellow-500', bg: 'bg-yellow-500/10',
          title: 'New Certificate Issued', text: `For ${c.course_name}`, time: c.created_at, link: '/dashboard/certificates'
        }));
      }
      if (courses) {
        courses.forEach((c: any) => items.push({
          id: `co-${c.id}`, type: 'course', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-500/10',
          title: 'New Course Added', text: c.title, time: c.created_at, link: '/dashboard/courses'
        }));
      }
      if (events) {
        events.forEach((e: any) => items.push({
          id: `e-${e.id}`, type: 'event', icon: Calendar, color: 'text-amber-500', bg: 'bg-amber-500/10',
          title: 'Upcoming Event', text: e.title, time: e.created_at, link: '/dashboard/events'
        }));
      }
      
      items.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
      const sorted = items.slice(0, 5);
      setNotifications(sorted);

      if (sorted.length > 0) {
        const lastViewed = localStorage.getItem('user_last_viewed_notification');
        if (lastViewed && new Date(sorted[0].time).getTime() <= new Date(lastViewed).getTime()) {
          setViewed(true);
        }
      }
    }
    load();

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={() => { 
        setOpen(!open); 
        setViewed(true); 
        if (notifications.length > 0) {
          localStorage.setItem('user_last_viewed_notification', notifications[0].time);
        }
      }} className="relative w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
        <Bell className="w-5 h-5" />
        {notifications.length > 0 && !viewed && (
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0A1A17]"></span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#0A1A17] rounded-2xl shadow-xl border border-gray-200 dark:border-white/10 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
          <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
            <h3 className="font-bold text-text-heading dark:text-white">Notifications</h3>
            {notifications.length > 0 && <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">{notifications.length} New</span>}
          </div>
          
          <div className="max-h-[300px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-500 flex flex-col items-center">
                <AlertCircle className="w-8 h-8 mb-2 opacity-20" />
                <p className="text-sm">No new notifications</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-white/5">
                {notifications.map(n => {
                  const Icon = n.icon;
                  return (
                    <Link key={n.id} href={n.link} onClick={() => setOpen(false)} className="flex items-start gap-3 p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                      <div className={`w-8 h-8 rounded-full ${n.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                        <Icon className={`w-4 h-4 ${n.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-text-heading dark:text-white">{n.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{n.text}</p>
                        <p className="text-[10px] text-gray-400 mt-1 font-medium">{new Date(n.time).toLocaleDateString()}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
          
          <div className="p-3 border-t border-gray-100 dark:border-white/5">
            <button className="w-full py-1.5 text-xs font-bold text-gray-500 hover:text-primary transition-colors text-center">
              Mark all as read
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
