"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Calendar, MapPin, ArrowRight, Zap, Trophy, PartyPopper, Code2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useState, useEffect } from "react";

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      if (!supabase) return;
      try {
        const { data, error } = await supabase
          .from('events')
          .select('*')
          .order('date', { ascending: true });
        
        if (data) setEvents(data);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  const now = new Date();
  const upcomingEvents = events.filter(e => new Date(e.date) >= now);
  const pastEvents = events.filter(e => new Date(e.date) < now);

  const featuredEvent = upcomingEvents.length > 0 ? upcomingEvents[0] : null;

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden selection:bg-primary/30">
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
              JOIN US
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-black text-[#1a365d] dark:text-white text-center mb-8 tracking-tight"
            >
              TECHTONIC EVENTS.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-text-body dark:text-gray-400 text-center max-w-2xl font-medium mb-10"
            >
              Connect, Compete, Create. Join our vibrant community in shaping the future of technology.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="w-16 h-[2px] bg-primary mx-auto"
            />
          </div>
        </div>

        {/* FEATURED EVENT BANNER */}
        {featuredEvent && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-28 relative rounded-[2.5rem] bg-gray-50 dark:bg-[#111827] border border-gray-200/50 dark:border-white/10 p-8 md:p-16 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 group hover:border-primary/50 transition-colors shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] group-hover:bg-primary/30 transition-colors duration-700" />
            
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Featured Event
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-text-heading dark:text-white mb-6 leading-tight">
                {featuredEvent.title}
              </h2>
              <p className="text-xl text-text-body mb-8">
                {featuredEvent.description}
              </p>
              <div className="flex flex-wrap items-center gap-6 mb-8">
                <div className="flex items-center gap-2 text-text-heading dark:text-white font-medium">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>{new Date(featuredEvent.date).toLocaleDateString()}</span>
                </div>
                {featuredEvent.location && (
                  <div className="flex items-center gap-2 text-text-heading dark:text-white font-medium">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>{featuredEvent.location}</span>
                  </div>
                )}
              </div>
              <a href={featuredEvent.registration_link || '#'} className="px-8 py-4 rounded-xl bg-primary text-white font-bold text-lg hover:bg-emerald-600 transition-colors inline-flex items-center gap-2 shadow-lg shadow-primary/30 hover:shadow-primary/50">
                Register Now <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            
            <div className="relative z-10 hidden lg:flex items-center justify-center">
              <div className="w-64 h-64 rounded-full border-4 border-dashed border-primary/30 animate-[spin_20s_linear_infinite] flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border-4 border-primary/20 animate-[spin_15s_linear_infinite_reverse] flex items-center justify-center">
                  <Trophy className="w-16 h-16 text-primary animate-[spin_20s_linear_infinite_reverse]" />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* EVENTS LIST */}
        <div className="space-y-28 relative z-10">
          {loading ? (
            <div className="text-center py-20">Loading events...</div>
          ) : (
            <>
              {/* Upcoming Events */}
              {upcomingEvents.length > 0 && (
                <div>
                  <div className="mb-12">
                    <div className="flex items-center gap-6 mb-4">
                      <h2 className="text-4xl md:text-5xl font-serif font-black tracking-tight text-text-heading dark:text-white whitespace-nowrap">
                        Upcoming Events
                      </h2>
                      <div className="h-[2px] bg-primary/20 flex-1 mt-2" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="group flex flex-col rounded-[2rem] bg-gray-50 dark:bg-[#111827] border border-gray-200/50 dark:border-white/10 overflow-hidden hover:border-primary/50 transition-colors shadow-lg">
                        {event.image_url && (
                          <img src={event.image_url} alt={event.title} className="w-full h-48 object-cover" />
                        )}
                        <div className="p-8 pb-6 relative flex-1">
                          <h3 className="text-2xl font-bold text-text-heading dark:text-white mb-4 group-hover:text-primary transition-colors">
                            {event.title}
                          </h3>
                          <p className="text-text-body mb-6 line-clamp-3">
                            {event.description}
                          </p>
                          <div className="space-y-3">
                            <div className="flex items-center gap-3 text-sm text-text-heading dark:text-gray-300 font-medium">
                              <Calendar className="w-4 h-4 text-primary" />
                              {new Date(event.date).toLocaleDateString()}
                            </div>
                            {event.location && (
                              <div className="flex items-center gap-3 text-sm text-text-heading dark:text-gray-300 font-medium">
                                <MapPin className="w-4 h-4 text-primary" />
                                {event.location}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="p-8 pt-0 mt-auto">
                          <a href={event.registration_link || '#'} className="w-full py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 bg-gray-100 dark:bg-[#011C16] text-text-heading dark:text-white group-hover:bg-primary group-hover:text-white">
                            Register Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Past Events */}
              {pastEvents.length > 0 && (
                <div>
                  <div className="mb-12">
                    <div className="flex items-center gap-6 mb-4">
                      <h2 className="text-4xl md:text-5xl font-serif font-black tracking-tight text-text-heading dark:text-white whitespace-nowrap">
                        Past Events
                      </h2>
                      <div className="h-[2px] bg-primary/20 flex-1 mt-2" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pastEvents.map((event) => (
                      <div key={event.id} className="group flex flex-col rounded-[2rem] bg-gray-50 dark:bg-[#111827] border border-gray-200/50 dark:border-white/10 overflow-hidden hover:border-primary/50 transition-colors shadow-lg opacity-70 hover:opacity-100">
                        {event.image_url && (
                          <img src={event.image_url} alt={event.title} className="w-full h-48 object-cover" />
                        )}
                        <div className="p-8 pb-6 relative flex-1">
                          <h3 className="text-2xl font-bold text-text-heading dark:text-white mb-4 group-hover:text-primary transition-colors">
                            {event.title}
                          </h3>
                          <div className="space-y-3">
                            <div className="flex items-center gap-3 text-sm text-text-heading dark:text-gray-300 font-medium">
                              <Calendar className="w-4 h-4 text-primary" />
                              {new Date(event.date).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
