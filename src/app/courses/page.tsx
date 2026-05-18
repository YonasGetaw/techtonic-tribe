"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Clock, SignalHigh, ArrowRight, Code2, Loader2, BookOpen, User } from "lucide-react";

const GRADIENTS = [
  "from-emerald-500/10 to-transparent",
  "from-blue-500/10 to-transparent",
  "from-purple-500/10 to-transparent",
  "from-orange-500/10 to-transparent",
];

const COLORS = [
  "text-emerald-500",
  "text-blue-500",
  "text-purple-500",
  "text-orange-500",
];

export default function CoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!supabase) return;
      const { data } = await supabase
        .from('courses')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false });
      setCourses(data || []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden selection:bg-primary/30">
      <Navbar />

      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        
        {/* HERO */}
        <div className="relative w-full pt-4 pb-16 md:pt-8 md:pb-24 flex flex-col items-center justify-center mb-16 overflow-hidden">
          {/* Grid Background */}
          <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
          
          <div className="relative z-10 flex flex-col items-center">
            {/* Small Top Title */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-6 text-center"
            >
              LEARN & GROW
            </motion.p>

            {/* Main Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-black text-[#1a365d] dark:text-white text-center mb-8 tracking-tight"
            >
              MASTER THE FUTURE.
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-text-body dark:text-gray-400 text-center max-w-2xl font-medium mb-10"
            >
              Industry-aligned, project-based courses designed to take you from absolute beginner to production-ready developer.
            </motion.p>

            {/* Bottom Line */}
            <motion.div 
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="w-16 h-[2px] bg-primary mx-auto"
            />
          </div>
        </div>

        {/* COURSES GRID */}
        <div className="relative z-10 mb-32">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
          ) : courses.length === 0 ? (
            <div className="text-center text-gray-400 py-16">
              <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium">No active courses available right now.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course, index) => {
                const bgGradient = GRADIENTS[index % GRADIENTS.length];
                const color = COLORS[index % COLORS.length];

                return (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    key={course.id}
                    className="group relative flex flex-col p-8 rounded-[2.5rem] bg-white dark:bg-[#08131a] border border-gray-200/80 shadow-md dark:shadow-none dark:border-white/10 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 overflow-hidden"
                  >
                    {/* Elegant Hover Glow */}
                    <div className={`absolute -inset-px rounded-[2.5rem] bg-gradient-to-b ${bgGradient} opacity-0 group-hover:opacity-[0.05] dark:group-hover:opacity-[0.15] transition-opacity duration-500`} />
                    
                    {/* Image Header */}
                    <div className="relative -mx-8 -mt-8 mb-8 h-48 overflow-hidden bg-gray-100 dark:bg-[#011C16]">
                      {course.image_url ? (
                        <img src={course.image_url} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Code2 className="w-16 h-16 text-gray-300 dark:text-white/10" />
                        </div>
                      )}
                    </div>

                    <div className="relative z-10 flex flex-col h-full">
                      {/* Top row: Icon and Category/Status */}
                      <div className="flex justify-between items-center mb-6">
                        <div className={`p-3 rounded-2xl bg-gray-50 dark:bg-white/5 ${color} shadow-sm dark:shadow-none ring-1 ring-gray-100 dark:ring-white/5`}>
                          <Code2 className="w-6 h-6" />
                        </div>
                        <span className="px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] bg-gray-100 dark:bg-white/5 text-text-body dark:text-gray-300">
                          {course.status}
                        </span>
                      </div>

                      {/* Title and Description */}
                      <div className="mb-8 flex-1">
                        <h3 className="text-2xl lg:text-3xl font-black text-text-heading dark:text-white mb-4 group-hover:text-primary transition-colors duration-300 leading-tight line-clamp-2">
                          {course.title}
                        </h3>
                        <p className="text-base text-text-body dark:text-gray-400 font-medium leading-relaxed line-clamp-3">
                          {course.description}
                        </p>
                      </div>

                      {/* Stats Row */}
                      <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-100 dark:border-white/5">
                        {course.duration && (
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                              <Clock className="w-3.5 h-3.5 text-primary" />
                            </div>
                            <span className="text-xs font-bold text-text-heading dark:text-white uppercase tracking-wider">{course.duration}</span>
                          </div>
                        )}
                        {course.instructor && (
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                              <User className="w-3.5 h-3.5 text-primary" />
                            </div>
                            <span className="text-xs font-bold text-text-heading dark:text-white uppercase tracking-wider line-clamp-1 max-w-[100px]">{course.instructor}</span>
                          </div>
                        )}
                      </div>

                      {/* Footer: Button */}
                      <div className="flex items-end justify-end mt-auto">
                        <button className="w-14 h-14 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center group-hover:bg-primary text-text-heading dark:text-white group-hover:text-white transition-all duration-300 ring-1 ring-gray-200 dark:ring-white/10 group-hover:ring-transparent">
                          <ArrowRight className="w-6 h-6 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* WHY LEARN WITH US */}
        <div className="mt-32 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
            
            {/* Sticky Header Left Side */}
            <div className="lg:w-1/3 shrink-0 lg:sticky lg:top-40">
              <div className="w-12 h-[3px] bg-primary mb-8" />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-black text-text-heading dark:text-white leading-[1.1] mb-6">
                The Techtonic <br className="hidden lg:block"/> Advantage.
              </h2>
              <p className="text-text-body text-base md:text-lg font-medium leading-relaxed">
                Why our courses consistently produce the top <span className="text-primary font-bold">1%</span> of student developers.
              </p>
            </div>

            {/* Scrollable Cards Right Side */}
            <div className="lg:w-2/3 space-y-8 w-full">
              
              {/* Card 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                className="group relative p-8 md:p-12 bg-white dark:bg-[#08131a]/80 rounded-[2.5rem] hover:bg-gray-50 dark:hover:bg-[#0a1824] transition-all duration-500 overflow-hidden border border-gray-200/80 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-primary/5"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] group-hover:bg-primary/10 transition-colors duration-700 pointer-events-none" />
                <div className="flex flex-col sm:flex-row gap-8 items-start relative z-10">
                  <div className="flex items-center justify-center w-14 h-14 rounded-[1.2rem] bg-gray-50 dark:bg-white/5 ring-1 ring-gray-100 dark:ring-white/5 shadow-sm text-xl font-black text-primary shrink-0 group-hover:scale-110 transition-transform duration-500">
                    01
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-text-heading dark:text-white mb-3 group-hover:text-primary transition-colors duration-300">Project-Based</h3>
                    <p className="text-base text-text-body dark:text-gray-400 font-medium leading-relaxed">
                      No boring tutorials. You build real-world applications from day one, giving you a powerful portfolio that stands out to top employers.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Card 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.1 }}
                className="group relative p-8 md:p-12 bg-white dark:bg-[#08131a]/80 rounded-[2.5rem] hover:bg-gray-50 dark:hover:bg-[#0a1824] transition-all duration-500 overflow-hidden border border-gray-200/80 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-primary/5"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] group-hover:bg-primary/10 transition-colors duration-700 pointer-events-none" />
                <div className="flex flex-col sm:flex-row gap-8 items-start relative z-10">
                  <div className="flex items-center justify-center w-14 h-14 rounded-[1.2rem] bg-gray-50 dark:bg-white/5 ring-1 ring-gray-100 dark:ring-white/5 shadow-sm text-xl font-black text-primary shrink-0 group-hover:scale-110 transition-transform duration-500">
                    02
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-text-heading dark:text-white mb-3 group-hover:text-primary transition-colors duration-300">Expert Mentorship</h3>
                    <p className="text-base text-text-body dark:text-gray-400 font-medium leading-relaxed">
                      Get stuck? Our senior members and alumni are always available to review your code, provide architectural guidance, and accelerate your learning.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Card 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.2 }}
                className="group relative p-8 md:p-12 bg-white dark:bg-[#08131a]/80 rounded-[2.5rem] hover:bg-gray-50 dark:hover:bg-[#0a1824] transition-all duration-500 overflow-hidden border border-gray-200/80 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-primary/5"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] group-hover:bg-primary/10 transition-colors duration-700 pointer-events-none" />
                <div className="flex flex-col sm:flex-row gap-8 items-start relative z-10">
                  <div className="flex items-center justify-center w-14 h-14 rounded-[1.2rem] bg-gray-50 dark:bg-white/5 ring-1 ring-gray-100 dark:ring-white/5 shadow-sm text-xl font-black text-primary shrink-0 group-hover:scale-110 transition-transform duration-500">
                    03
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-text-heading dark:text-white mb-3 group-hover:text-primary transition-colors duration-300">Career Ready</h3>
                    <p className="text-base text-text-body dark:text-gray-400 font-medium leading-relaxed">
                      We teach the exact modern tech stacks (React, Node, Python, Cloud) that companies are actively hiring for, ensuring you're ready for day one on the job.
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
