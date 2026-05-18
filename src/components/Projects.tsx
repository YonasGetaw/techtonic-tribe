"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Code, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const GRADIENTS = [
  "from-blue-500 to-cyan-400",
  "from-purple-500 to-pink-500",
  "from-orange-400 to-rose-400",
  "from-emerald-500 to-teal-400",
  "from-amber-400 to-orange-500",
  "from-indigo-500 to-purple-500",
];

export function Projects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      if (!supabase) { setLoading(false); return; }
      try {
        const { data, error } = await supabase
          .from("projects")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(3);
        if (error) throw error;
        setProjects(data || []);
      } catch (err) {
        console.error("Error fetching projects:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-24 bg-white dark:bg-[#03251D] relative overflow-hidden">
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 text-text-heading"
          >
            Built by the Tribe
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl font-medium leading-relaxed text-gray-600 dark:text-gray-400 max-w-2xl mx-auto tracking-wide"
          >
            Explore some of the amazing projects designed and developed by our talented members.
          </motion.p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-48">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <p className="text-lg">No projects yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex flex-col rounded-3xl bg-gray-50 dark:bg-[#111827] border border-gray-100 dark:border-white/5 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className={`w-full h-48 bg-gradient-to-br ${GRADIENTS[index % GRADIENTS.length]} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                  {project.image_url ? (
                    <img 
                      src={project.image_url} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Code className="w-16 h-16 text-white/40" />
                    </div>
                  )}
                </div>

                {/* Project Details */}
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-text-heading group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-text-body mb-6 flex-1 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Links */}
                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-100 dark:border-white/5">
                    {project.github_link && (
                      <a href={project.github_link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-text-body hover:text-primary transition-colors">
                        <Code className="w-4 h-4" /> Code
                      </a>
                    )}
                    {project.demo_link && (
                      <a href={project.demo_link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-text-body hover:text-primary transition-colors">
                        <ExternalLink className="w-4 h-4" /> Live Demo
                      </a>
                    )}
                    {!project.github_link && !project.demo_link && (
                      <span className="text-sm text-gray-400 italic">No links available</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
        
        <div className="mt-16 flex justify-center">
          <Link href="/projects">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 px-8 py-4 rounded-full bg-gray-50 dark:bg-gray-800 text-text-heading font-semibold hover:text-primary border border-gray-100 dark:border-white/5 shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              View More Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>
        </div>

      </div>
    </section>
  );
}

