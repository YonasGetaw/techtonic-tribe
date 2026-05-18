"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X, LayoutDashboard } from "lucide-react"
import { ThemeToggle } from "./ThemeToggle"
import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Courses", href: "/courses" },
  { name: "Events", href: "/events" },
  { name: "Projects", href: "/projects" },
  { name: "Gallery", href: "/gallery" },
  { name: "Our Team", href: "/team" },
  { name: "Blogs", href: "/#blog" },
  { name: "Contact", href: "/#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [user, setUser] = useState<any>(null)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => { setScrolled(window.scrollY > 20) }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  async function handleLogout() {
    if (!supabase) return
    await supabase.auth.signOut()
    setUser(null)
    router.push('/')
  }


  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${
      scrolled 
        ? "bg-white/95 dark:bg-[#011C16]/95 backdrop-blur-md border-b border-border-accent dark:border-white/10 shadow-sm py-2" 
        : "bg-transparent border-b border-transparent py-4"
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center justify-between relative">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo-light.png" alt="Techtonic Tribe" className="h-10 md:h-12 w-auto block dark:hidden" />
            <img src="/logo-dark.png" alt="Techtonic Tribe" className="h-10 md:h-12 w-auto hidden dark:block" />
          </Link>
          
          {/* Desktop Nav - Centered */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2">
            <div className="flex items-center space-x-6">
              {NAV_LINKS.map((link) => {
                const isHashLink = link.href.includes('#');
                const isActive = link.href === '/' 
                  ? pathname === '/' 
                  : (!isHashLink && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`transition-colors font-bold text-[13px] hover:text-primary ${
                      isActive ? "text-primary" : (scrolled ? "text-text-body dark:text-gray-300" : "dark:text-gray-200 text-gray-600")
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center space-x-3">
            <ThemeToggle className={scrolled ? "text-text-body dark:text-white" : "dark:text-white text-text-body"} />
            {user ? (
              <>
                <Link href="/dashboard" className="flex items-center gap-1.5 bg-primary hover:bg-accent-hover text-white px-4 py-1.5 rounded-md font-bold text-[12px] transition-colors">
                  <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
                </Link>
                <button onClick={handleLogout} className="text-[12px] font-bold text-gray-500 hover:text-primary transition-colors">Sign Out</button>
              </>
            ) : (
              <>
                <Link href="/login" className="bg-primary hover:bg-accent-hover text-white px-4 py-1.5 rounded-md font-bold text-[12px] transition-colors">Login</Link>
                <span className={`text-[11px] font-medium uppercase ${scrolled ? "text-gray-500" : "dark:text-gray-400 text-gray-500"}`}>Or</span>
                <Link href="/signup" className="bg-primary hover:bg-accent-hover text-white px-4 py-1.5 rounded-md font-bold text-[12px] transition-colors">Sign up</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-4">
            <ThemeToggle className={scrolled ? "text-text-body dark:text-white" : "dark:text-white text-text-heading"} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'text-text-heading dark:text-white' : 'dark:text-white text-text-heading'} focus:outline-none`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-border-accent dark:border-white/10 bg-white dark:bg-[#011C16]">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {NAV_LINKS.map((link) => {
              const isHashLink = link.href.includes('#');
              const isActive = link.href === '/' 
                ? pathname === '/' 
                : (!isHashLink && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`block rounded-md px-3 py-2 text-sm font-bold hover:bg-secondary hover:text-primary dark:hover:bg-white/10 ${isActive ? 'text-primary' : 'text-text-heading dark:text-white'}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="mt-4 border-t border-border-accent dark:border-white/10 pt-4 flex flex-col space-y-2 px-3">
              {user ? (
                <>
                  <Link href="/dashboard" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-bold bg-primary text-white">
                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                  </Link>
                  <button onClick={() => { handleLogout(); setIsOpen(false); }} className="block text-center rounded-md px-3 py-2 text-sm font-bold text-red-500 border border-red-200 dark:border-red-500/20">
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setIsOpen(false)} className="block text-center rounded-md px-3 py-2 text-sm font-bold text-text-heading dark:text-white border border-border-accent dark:border-white/10">Login</Link>
                  <Link href="/signup" onClick={() => setIsOpen(false)} className="block text-center rounded-md px-3 py-2 text-sm font-bold bg-primary text-white hover:bg-accent-hover">Sign up</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
