"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ExternalLink, Code, Globe, Smartphone, BrainCircuit, Cpu, Link } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useState, useEffect } from "react";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      if (!supabase) return;
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (data) setProjects(data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#011C16] overflow-hidden selection:bg-primary/30">
      <Navbar />

      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        
        {/* HERO */}
        <div className="relative w-full pt-4 pb-16 md:pt-8 md:pb-24 flex flex-col items-center justify-center mb-16 overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
          
          <div className="relative z-10 flex flex-col items-center">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-6 text-center"
            >
              OUR WORK
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-black text-[#1a365d] dark:text-white text-center mb-8 tracking-tight"
            >
              INNOVATIVE PROJECTS.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-text-body dark:text-gray-400 text-center max-w-2xl font-medium mb-10"
            >
              Discover the innovative solutions and creative applications built by the Techtonic Tribe community.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="w-16 h-[2px] bg-primary mx-auto"
            />
          </div>
        </div>

        {/* PROJECTS LIST */}
        <div className="space-y-28 relative z-10">
          {loading ? (
            <div className="text-center py-20 text-gray-500">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="text-center py-20 text-gray-500">No projects found. Check back later!</div>
          ) : (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index % 3) * 0.1 }}
                    className="group relative flex flex-col rounded-[2.5rem] bg-white dark:bg-[#08131a] border border-gray-200/80 shadow-md dark:shadow-none dark:border-white/10 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 overflow-hidden"
                  >
                    <div className={`w-full h-56 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-white/5 dark:to-white/10 relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                      {project.image_url ? (
                        <img 
                          src={project.image_url} 
                          alt={project.title} 
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Code className="w-12 h-12 text-gray-300 dark:text-gray-600" />
                        </div>
                      )}
                    </div>

                    <div className="p-8 flex flex-col flex-1 relative z-20">
                      <h3 className="text-2xl lg:text-3xl font-black mb-2 text-text-heading dark:text-white group-hover:text-primary transition-colors duration-300 leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm font-bold text-primary mb-4">By {project.author || 'Anonymous'}</p>
                      
                      <p className="text-base lg:text-lg text-text-body dark:text-gray-400 font-medium leading-relaxed mb-8 flex-1 line-clamp-3">
                        {project.description}
                      </p>

                      <div className="flex items-center gap-6 mt-auto pt-6 border-t border-gray-100 dark:border-white/5">
                        {project.github_link && (
                          <a href={project.github_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold text-text-body dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors group/link">
                            <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center group-hover/link:bg-primary/10 transition-colors">
                              <Code className="w-4 h-4 group-hover/link:text-primary" />
                            </div>
                            Code
                          </a>
                        )}
                        {project.demo_link && (
                          <a href={project.demo_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold text-text-body dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors group/link">
                            <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center group-hover/link:bg-primary/10 transition-colors">
                              <ExternalLink className="w-4 h-4 group-hover/link:text-primary" />
                            </div>
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>

      </main>

      <Footer />
    </div>
  );
}
