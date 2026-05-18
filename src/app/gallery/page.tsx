"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Trophy, Zap, Wrench, PartyPopper, type LucideIcon, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

const CATEGORIES = ["Hackathon Moments", "Bootcamp Sessions", "Workshop Highlights", "Community & Fun"];

const CATEGORY_META: Record<string, { label: string; icon: LucideIcon; color: string; description: string }> = {
  "Hackathon Moments": { label: "Hackathon Moments", icon: Trophy, color: "text-amber-500", description: "The intensity, the creativity, and the breakthroughs captured in our hackathons" },
  "Bootcamp Sessions": { label: "Bootcamp Sessions", icon: Zap, color: "text-blue-500", description: "Hands-on learning, late-night coding, and milestone celebrations" },
  "Workshop Highlights": { label: "Workshop Highlights", icon: Wrench, color: "text-emerald-500", description: "Focused learning sessions with our expert mentors and guest speakers" },
  "Community & Fun": { label: "Community & Fun", icon: PartyPopper, color: "text-pink-500", description: "The bonds we build beyond the code — game nights, outings, and celebrations" },
};

export default function GalleryPage() {
  const [galleryImages, setGalleryImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGallery() {
      try {
        if (!supabase) return;
        const { data, error } = await supabase
          .from("gallery")
          .select("*")
          .order("created_at", { ascending: false });
          
        if (error) throw error;
        setGalleryImages(data || []);
      } catch (error) {
        console.error("Error fetching gallery:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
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
              MEMORIES
            </motion.p>

            {/* Main Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-black text-[#1a365d] dark:text-white text-center mb-8 tracking-tight"
            >
              CAPTURED MOMENTS.
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-text-body dark:text-gray-400 text-center max-w-2xl font-medium mb-10"
            >
              A visual journey through our hackathons, bootcamps, and daily coding sessions.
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

        {/* GALLERY BY CATEGORY */}
        <div className="space-y-28 relative z-10">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
          ) : galleryImages.length === 0 ? (
            <div className="text-center text-gray-500 py-12">
              <p className="text-xl font-medium">No images have been uploaded yet.</p>
              <p className="text-sm mt-2">Check back later for new photos!</p>
            </div>
          ) : (
            CATEGORIES.map((category) => {
              const categoryImages = galleryImages.filter(img => img.category === category);
              const meta = CATEGORY_META[category];
              if (categoryImages.length === 0) return null;

              return (
                <div key={category}>
                  {/* Category Header */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                  >
                    <div className="flex items-center gap-6 mb-4">
                      <h2 className="text-4xl md:text-5xl font-serif font-black tracking-tight text-text-heading dark:text-white whitespace-nowrap">
                        {meta.label}
                      </h2>
                      <div className="h-[2px] bg-primary/20 flex-1 mt-2" />
                    </div>
                    <p className="text-text-body text-lg md:text-xl font-medium">{meta.description}</p>
                  </motion.div>

                  {/* Photo Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {categoryImages.map((image, index) => (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08 }}
                        key={image.id}
                        className="group relative rounded-xl overflow-hidden bg-gray-100 dark:bg-[#111827] border border-gray-200/50 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-500 aspect-[4/3]"
                      >
                        <img 
                          src={image.image_url} 
                          alt={image.title || "Gallery image"}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {image.title && (
                          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <p className="text-white font-medium text-sm md:text-base">{image.title}</p>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>

      </main>

      <Footer />
    </div>
  );
}
