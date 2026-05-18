'use client';

import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { Bell, UserPlus, Mail, AlertCircle, Calendar } from 'lucide-react';
import Link from 'next/link';

export function AdminNotifications() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [viewed, setViewed] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Basic implementation that pulls recent users & messages as mock notifications
    async function load() {
      if (!supabase) return;
      const [{ data: users }, { data: msgs }] = await Promise.all([
        supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(3),
        supabase.from('messages').select('*').eq('status', 'unread').order('created_at', { ascending: false }).limit(3)
      ]);
      
      const items: any[] = [];
      if (users) {
        users.forEach(u => items.push({
          id: `u-${u.id}`, type: 'user', icon: UserPlus, color: 'text-blue-500', bg: 'bg-blue-500/10',
          title: 'New User Registration', text: `${u.first_name} ${u.last_name} joined.`, time: u.created_at, link: '/admin/users'
        }));
      }
      if (msgs) {
        msgs.forEach(m => items.push({
          id: `m-${m.id}`, type: 'message', icon: Mail, color: 'text-orange-500', bg: 'bg-orange-500/10',
          title: 'New Message', text: `From ${m.name}`, time: m.created_at, link: '/admin/messages'
        }));
      }
      
      items.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
      const sorted = items.slice(0, 5);
      setNotifications(sorted);

      if (sorted.length > 0) {
        const lastViewed = localStorage.getItem('admin_last_viewed_notification');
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
          localStorage.setItem('admin_last_viewed_notification', notifications[0].time);
        }
      }} className="relative w-9 h-9 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-500 hover:text-primary transition-colors">
        <Bell className="w-4 h-4" />
        {notifications.length > 0 && !viewed && (
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#030D0A]"></span>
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
