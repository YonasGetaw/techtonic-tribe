'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { ThemeToggle } from '@/components/ThemeToggle';
import { UserNotifications } from '@/components/UserNotifications';
import {
  LayoutDashboard, User, BookOpen, Calendar, FolderKanban,
  Image, FileText, LogOut, Menu, X, Bell, ChevronRight, Award
} from 'lucide-react';

const NAV = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Profile', href: '/dashboard/profile', icon: User },
  { label: 'Certificates', href: '/dashboard/certificates', icon: Award },
  { label: 'Courses', href: '/dashboard/courses', icon: BookOpen },
  { label: 'Events', href: '/dashboard/events', icon: Calendar },
  { label: 'Projects', href: '/dashboard/projects', icon: FolderKanban },
  { label: 'Gallery', href: '/dashboard/gallery', icon: Image },
  { label: 'Blog', href: '/dashboard/blog', icon: FileText },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [profileLoading, setProfileLoading] = useState(true);

  // Persist sidebar state
  useEffect(() => {
    const saved = localStorage.getItem('user_sidebar_collapsed');
    if (saved === 'true') setCollapsed(true);
  }, []);

  function toggleCollapse() {
    setCollapsed(prev => {
      localStorage.setItem('user_sidebar_collapsed', String(!prev));
      return !prev;
    });
  }

  useEffect(() => {
    async function loadProfile() {
      try {
        if (!supabase) { router.push('/login'); return; }
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) { router.push('/login'); return; }
        const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        setProfile(data || { first_name: 'Unknown', last_name: 'User', department: 'Not Set' });
      } catch (err) {
        console.error(err);
      } finally {
        setProfileLoading(false);
      }
    }
    loadProfile();
  }, [router]);

  async function handleLogout() {
    if (!supabase) return;
    await supabase.auth.signOut();
    router.push('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#011C16] flex">

      {/* ── Sidebar ── */}
      <aside className={`fixed top-16 bottom-0 left-0 z-40 flex flex-col
        bg-white dark:bg-[#021F19]
        border-r border-gray-200 dark:border-white/10
        shadow-[4px_0_24px_rgba(0,0,0,0.02)] dark:shadow-[4px_0_24px_rgba(0,0,0,0.2)]
        transition-all duration-300 ease-in-out
        ${collapsed ? 'w-16' : 'w-64'}
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>

        {/* Nav */}
        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {NAV.filter((item) => {
            if (profile?.role === 'instructor') {
              return ['Overview', 'Courses', 'Events', 'Gallery', 'Blog'].includes(item.label);
            }
            return true;
          }).map(({ label, href, icon: Icon }) => {
            const active = href === '/dashboard' ? pathname === href : pathname?.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                title={collapsed ? label : undefined}
                className={`group flex items-center rounded-xl font-semibold text-sm transition-all duration-150
                  ${collapsed ? 'justify-center w-10 h-10 mx-auto' : 'gap-3 px-3 py-2.5 w-full'}
                  ${active
                    ? 'bg-slate-100 text-slate-900 dark:bg-white/[0.08] dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/[0.05] hover:text-gray-900 dark:hover:text-white'
                  }`}
              >
                <div className={`flex items-center justify-center shrink-0 transition-all rounded-lg
                  ${collapsed ? 'w-8 h-8' : 'w-7 h-7'}
                  ${active ? 'bg-white/50 dark:bg-white/10' : 'bg-gray-100 dark:bg-white/[0.06] group-hover:bg-gray-200 dark:group-hover:bg-white/10'}`}>
                  <Icon className={`${collapsed ? 'w-4 h-4' : 'w-3.5 h-3.5'} ${active ? 'text-slate-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`} />
                </div>
                {!collapsed && <span className="truncate">{label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className={`pb-4 pt-2 border-t border-gray-100 dark:border-white/[0.06] ${collapsed ? 'px-2 flex justify-center' : 'px-2'}`}>
          <button
            onClick={handleLogout}
            title={collapsed ? 'Sign Out' : undefined}
            className={`group flex items-center rounded-xl font-semibold text-sm text-gray-500 dark:text-gray-400
              hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-all
              ${collapsed ? 'justify-center w-10 h-10' : 'gap-3 px-3 py-2.5 w-full'}`}
          >
            <div className={`flex items-center justify-center rounded-lg bg-gray-100 dark:bg-white/[0.06] group-hover:bg-red-100 dark:group-hover:bg-red-900/30 transition-all shrink-0
              ${collapsed ? 'w-8 h-8' : 'w-7 h-7'}`}>
              <LogOut className={`${collapsed ? 'w-4 h-4' : 'w-3.5 h-3.5'}`} />
            </div>
            {!collapsed && 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── Topbar (Full Width) ── */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white dark:bg-[#021F19] border-b border-gray-200 dark:border-white/10 flex items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center lg:w-[200px]">
            <img src="/logo-light.png" alt="Techtonic Tribe" className="h-8 w-auto block dark:hidden" />
            <img src="/logo-dark.png"  alt="Techtonic Tribe" className="h-8 w-auto hidden dark:block" />
          </Link>

          {/* Desktop sidebar toggle (always visible) */}
          <button
            onClick={toggleCollapse}
            className="hidden lg:flex w-9 h-9 rounded-xl items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-primary transition-colors"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Mobile hamburger */}
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden w-9 h-9 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-500 hover:text-primary">
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden lg:block ml-4">
            {(() => {
              const currentPage = NAV.find(l => l.href === '/dashboard' ? pathname === l.href : pathname?.startsWith(l.href));
              return currentPage ? (
                <span className="font-bold text-text-heading dark:text-white text-sm">{currentPage.label}</span>
              ) : null;
            })()}
          </div>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <UserNotifications />
          <ThemeToggle />
          <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-bold text-sm">
              {profileLoading ? '...' : (profile ? `${profile.first_name?.[0] || ''}${profile.last_name?.[0] || ''}` : '?')}
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <div className={`flex-1 flex flex-col min-h-screen pt-16 transition-all duration-300 ${collapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
        {/* Page content */}
        <main className="flex-1 p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
