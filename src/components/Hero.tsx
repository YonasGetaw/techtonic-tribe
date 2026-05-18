"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Code, Search } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useState, useEffect } from "react"

import { useRouter } from "next/navigation"

export function Hero() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [settings, setSettings] = useState({
    hero_title: 'Build the Future with Techtonic Tribe.',
    hero_subtitle: '',
    hero_description: 'Discover tech courses, epic hackathons, and innovative projects.'
  });

  useEffect(() => {
    async function fetchSettings() {
      if (!supabase) return;
      try {
        const { data, error } = await supabase
          .from('site_settings')
          .select('*')
          .limit(1)
          .single();
        if (data) {
          setSettings({
            hero_title: data.hero_title || 'Build the Future with Techtonic Tribe.',
            hero_subtitle: data.hero_subtitle || '',
            hero_description: data.hero_description || 'Discover tech courses, epic hackathons, and innovative projects.'
          });
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
      }
    }
    fetchSettings();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.toLowerCase();
    if (query.includes('course')) {
      router.push('/courses');
    } else if (query.includes('hackathon') || query.includes('event')) {
      router.push('/events');
    } else if (query.includes('project')) {
      router.push('/projects');
    } else if (query.trim() !== '') {
      router.push('/courses'); 
    }
  };

  return (
    <section className="relative overflow-hidden bg-white dark:bg-[#011C16] pt-32 min-h-[90vh] flex flex-col">

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center w-full mb-8">
        
        {settings.hero_subtitle && (
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
            {settings.hero_subtitle}
          </span>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-2xl md:text-4xl font-extrabold text-text-heading dark:text-white tracking-tight mb-3 max-w-3xl"
        >
          {settings.hero_title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm text-text-body dark:text-gray-400 mb-8 max-w-xl font-medium"
        >
          {settings.hero_description}
        </motion.p>

        {/* Search Bar matching screenshot perfectly */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-xl flex flex-col sm:flex-row shadow-lg dark:shadow-2xl rounded-md overflow-hidden border border-border-accent dark:border-white/10 bg-gray-100 dark:bg-[#063228]"
        >
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            </div>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-9 pr-3 py-2 md:py-2.5 border-0 bg-transparent text-text-heading dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-0 focus:outline-none text-[11px] md:text-xs focus:text-sm md:focus:text-base transition-all duration-300" 
              placeholder="Find courses, hackathons, projects..."
            />
          </div>
          <button type="submit" className="bg-primary hover:bg-accent-hover text-white font-bold py-2 md:py-2.5 px-5 flex items-center justify-center transition-colors text-xs md:text-sm">
            <Search className="w-3.5 h-3.5 md:w-4 md:h-4 mr-2" />
            Explore Now
          </button>
        </motion.form>
      </div>

      {/* Sample Image completely full width and touching bottom */}
      <motion.div
        initial={{ opacity: 0, marginTop: 20 }}
        animate={{ opacity: 1, marginTop: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="w-full mt-auto"
      >
        <div className="relative w-full h-[300px] md:h-[450px] lg:h-[550px] mix-blend-darken dark:mix-blend-normal overflow-hidden">
          {/* Light Mode Image */}
          <img 
            src="/hero-illustration-light.png" 
            alt="Tech Professionals Collaborating" 
            className="w-full h-full object-cover object-bottom dark:hidden"
          />
          {/* Dark Mode Image */}
          <img 
            src="/hero-illustration-dark.png" 
            alt="Tech Professionals Collaborating" 
            className="hidden w-full h-full object-cover object-bottom dark:block"
          />
        </div>
      </motion.div>
    </section>
  )
}
