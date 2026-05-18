'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Settings, Users, BookOpen, Calendar,
  Briefcase, Image as ImageIcon, FileText, Mail, Award,
  LogOut, Menu, X, ChevronRight, PanelLeftClose, PanelLeftOpen
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { AdminNotifications } from '@/components/AdminNotifications';
import { logoutAdmin } from '@/app/actions/auth';

const sidebarLinks = [
  { name: 'Overview',      href: '/admin',              icon: LayoutDashboard },
  { name: 'Landing Page',  href: '/admin/settings',     icon: Settings },
  { name: 'Users',         href: '/admin/users',         icon: Users },
  { name: 'Courses',       href: '/admin/courses',       icon: BookOpen },
  { name: 'Events',        href: '/admin/events',        icon: Calendar },
  { name: 'Projects',      href: '/admin/projects',      icon: Briefcase },
  { name: 'Gallery',       href: '/admin/gallery',       icon: ImageIcon },
  { name: 'Blog CMS',      href: '/admin/blogs',         icon: FileText },
  { name: 'Messages',      href: '/admin/messages',      icon: Mail },
  { name: 'Certificates',  href: '/admin/certificates',  icon: Award },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Persist sidebar state
  useEffect(() => {
    const saved = localStorage.getItem('admin_sidebar_collapsed');
    if (saved === 'true') setCollapsed(true);
  }, []);

  function toggleCollapse() {
    setCollapsed(prev => {
      localStorage.setItem('admin_sidebar_collapsed', String(!prev));
      return !prev;
    });
  }

  if (pathname === '/admin/login') {
    return <div className="min-h-screen bg-gray-50 dark:bg-background flex items-center justify-center">{children}</div>;
  }

  const handleLogout = async () => {
    await logoutAdmin();
    router.push('/login');
  };

  const currentPage = sidebarLinks.find(l => l.href === '/admin' ? pathname === l.href : pathname?.startsWith(l.href));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#030D0A] flex">

      {/* ── Sidebar ── */}
      <aside className={`fixed top-16 bottom-0 left-0 z-40 flex flex-col
        bg-white dark:bg-[#040F0C]
        border-r border-gray-100 dark:border-white/[0.06]
        shadow-[4px_0_24px_rgba(0,0,0,0.02)] dark:shadow-[4px_0_24px_rgba(0,0,0,0.2)]
        transition-all duration-300 ease-in-out
        ${collapsed ? 'w-16' : 'w-64'}
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Nav links */}
        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {sidebarLinks.map((link) => {
            const isActive = link.href === '/admin' ? pathname === link.href : pathname?.startsWith(link.href);
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? link.name : undefined}
                className={`group flex items-center rounded-xl font-semibold text-sm transition-all duration-150
                  ${collapsed ? 'justify-center w-10 h-10 mx-auto' : 'gap-3 px-3 py-2.5 w-full'}
                  ${isActive
                    ? 'bg-slate-100 text-slate-900 dark:bg-white/[0.08] dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/[0.05] hover:text-gray-900 dark:hover:text-white'
                  }`}
              >
                <div className={`flex items-center justify-center shrink-0 transition-all rounded-lg
                  ${collapsed ? 'w-8 h-8' : 'w-7 h-7'}
                  ${isActive ? 'bg-white/50 dark:bg-white/10' : 'bg-gray-100 dark:bg-white/[0.06] group-hover:bg-gray-200 dark:group-hover:bg-white/10'}`}>
                  <Icon className={`${collapsed ? 'w-4 h-4' : 'w-3.5 h-3.5'} ${isActive ? 'text-slate-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`} />
                </div>
                {!collapsed && <span className="truncate">{link.name}</span>}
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

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* ── Topbar (Full Width) ── */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white dark:bg-[#030D0A] border-b border-gray-100 dark:border-white/[0.06] flex items-center justify-between px-4 lg:px-6">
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
          <button onClick={() => setMobileOpen(true)} className="lg:hidden w-9 h-9 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-500 hover:text-primary">
            <Menu className="w-5 h-5" />
          </button>

          {/* Breadcrumb */}
          <div className="hidden lg:flex items-center gap-2 text-sm ml-4">
            {currentPage && (
              <span className="font-bold text-text-heading dark:text-white">{currentPage.name}</span>
            )}
          </div>
        </div>

          <div className="flex items-center gap-3 ml-auto">
            <AdminNotifications />
            <ThemeToggle />
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center text-white font-black text-sm shadow-md shadow-primary/30">
              A
            </div>
          </div>
        </header>

      {/* ── Main ── */}
      <div className={`flex-1 flex flex-col min-h-screen pt-16 transition-all duration-300 ${collapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6 xl:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
