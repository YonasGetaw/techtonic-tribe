"use client";

import Link from "next/link";
import { Code2 } from "lucide-react";
import { motion } from "framer-motion";

const TiktokIcon = (props: any) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" /></svg>
);

const TelegramIcon = (props: any) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M12 0C5.37 0 0 5.37 0 12c0 6.627 5.37 12 12 12 6.627 0 12-5.373 12-12C24 5.37 18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.223-.535.223l.188-2.623 4.823-4.35c.212-.19-.044-.296-.322-.11l-5.96 3.75-2.526-.812c-.551-.173-.564-.553.114-.821l9.87-3.805c.459-.168.868.046.848.576z" /></svg>
);

const LinkedinIcon = (props: any) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
);

export function Footer() {
  const socials = [
    {
      icon: TiktokIcon,
      label: "TikTok",
      href: "https://www.tiktok.com/@tech_tonic_tribe",
      color: "hover:text-black dark:hover:text-white",
    },
    {
      icon: TelegramIcon,
      label: "Telegram",
      href: "https://t.me/TechTonicTribe",
      color: "hover:text-[#0088cc]",
    },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/techtonic-tribe",
      color: "hover:text-[#0a66c2]",
    },
  ];

  const links = [
    { label: "ABOUT", href: "/about" },
    { label: "TRACKS", href: "/courses" },
    { label: "EVENTS", href: "/events" },
    { label: "PROJECTS", href: "/projects" },
  ];

  return (
    <footer className="relative mt-32 w-full bg-transparent pt-12 pb-24 overflow-hidden border-t border-gray-100 dark:border-white/5">
      <div className="mx-auto max-w-full px-4 sm:px-8">

        {/* Dotted Background Grid */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(156, 163, 175, 0.4) 1.5px, transparent 0)',
            backgroundSize: '32px 32px'
          }}
        />

        {/* Top Link Bar */}
        <div className="relative z-10 flex flex-col items-start justify-between gap-8 border-b border-gray-200 dark:border-white/10 pb-12 md:flex-row md:items-center">

          {/* Socials */}
          <div className="flex flex-wrap gap-8">
            {socials.map(({ icon: Icon, label, href, color }) => (
              <a
                key={label}
                href={href}
                className={`text-[10px] font-black uppercase tracking-[0.2em] text-text-body transition-all duration-300 flex items-center gap-2 ${color} hover:scale-105`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {label}
              </a>
            ))}
          </div>

          {/* Logo */}
          <Link href="/" className="hidden md:flex items-center gap-2">
            <img src="/logo-light.png" alt="Techtonic Tribe" className="h-14 md:h-16 w-auto block dark:hidden" />
            <img src="/logo-dark.png" alt="Techtonic Tribe" className="h-14 md:h-16 w-auto hidden dark:block" />
          </Link>

          {/* Links */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } }
            }}
            className="flex flex-wrap gap-8"
          >
            {links.map((link) => (
              <motion.div
                key={link.label}
                variants={{
                  hidden: { y: 20, opacity: 0 },
                  visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
                }}
              >
                <Link href={link.href} className="text-[10px] font-black uppercase tracking-[0.2em] text-text-body hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Giant Text */}
        <div className="relative z-0 mt-12 w-full text-center overflow-hidden">
          <motion.h2
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[10vw] sm:text-[11vw] lg:text-[10vw] font-black uppercase leading-[0.85] tracking-tight whitespace-nowrap"
            style={{ color: '#38ab15' }}
          >
            Techtonic Tribe
          </motion.h2>
        </div>

        {/* Bottom */}
        <div className="relative z-10 mt-12 flex flex-col items-center justify-between gap-8 border-t border-gray-200 dark:border-white/10 pt-12 md:flex-row">
          <p className="text-[9px] font-bold uppercase tracking-[0.5em] text-text-body/60">
            © {new Date().getFullYear()} TECHTONIC TRIBE. ALL RIGHTS RESERVED.
          </p>

          <div className="flex items-center gap-6">
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-text-body/60">
              Built by
            </span>

            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-text-body">
              TECHTONIC TRIBE
            </span>

          </div>
        </div>

      </div>
    </footer>
  );
}
