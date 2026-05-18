'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, FolderKanban, ExternalLink, Code } from 'lucide-react';
import { motion } from 'framer-motion';

const GRADIENTS = ['from-blue-500 to-cyan-400','from-purple-500 to-pink-500','from-orange-400 to-rose-400','from-emerald-500 to-teal-400','from-amber-400 to-orange-500','from-indigo-500 to-purple-500'];

export default function DashboardProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!supabase) return;
      const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
      setProjects(data || []);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-6">


      {projects.length === 0 ? (
        <div className="text-center text-gray-400 py-16"><FolderKanban className="w-12 h-12 mx-auto mb-3 opacity-30" /><p>No projects yet.</p></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="bg-white dark:bg-[#0A1A17] rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-md transition-all group">
              <div className={`h-40 bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]} relative overflow-hidden`}>
                {p.image_url ? (
                  <img src={p.image_url} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><Code className="w-12 h-12 text-white/40" /></div>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-black text-text-heading dark:text-white mb-1 group-hover:text-primary transition-colors">{p.title}</h3>
                {p.author && <p className="text-xs text-gray-400 mb-2">by {p.author}</p>}
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 mb-4">{p.description}</p>
                <div className="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-white/10">
                  {p.github_link && <a href={p.github_link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-primary transition-colors"><Code className="w-3.5 h-3.5" />Code</a>}
                  {p.demo_link && <a href={p.demo_link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-primary transition-colors"><ExternalLink className="w-3.5 h-3.5" />Live Demo</a>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
