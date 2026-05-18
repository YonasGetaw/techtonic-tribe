"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { Code2, Loader2, BookOpen } from "lucide-react";

const GRADIENTS = [
  "from-teal-400 to-emerald-500",
  "from-blue-400 to-indigo-500",
  "from-purple-400 to-fuchsia-500",
  "from-orange-400 to-pink-500",
];

export function Tracks() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!supabase) return;
      // Fetch up to 4 active courses
      const { data } = await supabase
        .from("courses")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(4);
      
      setCourses(data || []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <section id="tracks" className="py-24 bg-white dark:bg-[#03251D]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 text-text-heading dark:text-white"
          >
            Our Featured Courses
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl font-medium leading-relaxed text-gray-600 dark:text-gray-400 max-w-2xl mx-auto tracking-wide"
          >
            Choose your path and master the skills you need to thrive in the modern tech industry.
          </motion.p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-32">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : courses.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No active courses available right now.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.map((course, index) => {
              const color = GRADIENTS[index % GRADIENTS.length];
              
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group flex flex-col relative rounded-3xl bg-gray-50 dark:bg-[#111827] border border-gray-100 dark:border-white/5 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  {/* Glowing Background Hover Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 z-0`} />
                  
                  {/* Real 3D Image */}
                  <div className="relative w-full h-48 bg-[#011C16] overflow-hidden z-10 flex items-center justify-center">
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10`} />
                    {course.image_url ? (
                      <img 
                        src={course.image_url} 
                        alt={course.title} 
                        className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <Code2 className="w-16 h-16 text-white/20" />
                    )}
                    {/* Floating Icon */}
                    <div className="absolute bottom-4 left-6 z-20 flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
                      <Code2 className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex-1 flex flex-col relative z-10">
                    <h3 className="text-xl font-bold mb-4 text-text-heading dark:text-white group-hover:text-primary transition-colors duration-300 line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-text-body dark:text-gray-400 leading-relaxed flex-1 line-clamp-3">
                      {course.description}
                    </p>
                    {course.instructor && (
                      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-white/10 flex items-center justify-between text-xs font-bold text-gray-500 dark:text-gray-400">
                        <span>By {course.instructor}</span>
                        {course.duration && <span>{course.duration}</span>}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
