"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowUpRight, Code2, Users, Zap, Brain, Sparkles, Globe } from "lucide-react";

export default function AboutPage() {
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
              WHO WE ARE
            </motion.p>

            {/* Main Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-black text-[#1a365d] dark:text-white text-center mb-8 tracking-tight"
            >
              TECHTONIC TRIBE.
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-text-body dark:text-gray-400 text-center max-w-2xl font-medium mb-10"
            >
              Cultivating world-class developers to transform the technological landscape of Ethiopia.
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

        {/* NEW TEXT-DRIVEN ABOUT SECTION */}
        <div className="relative z-0 w-full py-24 md:py-32 mt-12">
          {/* Beautiful Dot Pattern */}
          <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.15] dark:opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(circle, #008b74 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
          
          {/* Subtle Glows */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />

          <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 space-y-32">
            
            {/* 01 / The Vision */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col md:flex-row gap-8 md:gap-16 items-start"
            >
              <div className="md:w-1/3 shrink-0">
                <p className="text-sm font-black uppercase tracking-[0.3em] text-primary">01 / The Vision</p>
              </div>
              <div className="md:w-2/3">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black text-text-heading dark:text-white leading-[1.1] mb-8">
                  We don't just write code. We architect the <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400 tracking-tight">future.</span>
                </h2>
                <div className="space-y-6 text-lg md:text-xl text-text-body dark:text-gray-400 font-medium leading-relaxed">
                  <p>
                    Techtonic Tribe was born from a simple yet powerful idea: bridging the massive gap between academic theory and industry-level software engineering. 
                  </p>
                  <p>
                    We believe in cultivating world-class developers right here in Ethiopia, equipping them with the practical skills needed to build production-ready systems and push the boundaries of innovation.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* 02 / The Impact */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col md:flex-row gap-8 md:gap-16 items-start"
            >
              <div className="md:w-1/3 shrink-0">
                <p className="text-sm font-black uppercase tracking-[0.3em] text-primary">02 / The Impact</p>
              </div>
              <div className="md:w-2/3 grid grid-cols-2 gap-12">
                <div>
                  <p className="text-6xl md:text-8xl font-black text-text-heading dark:text-white tracking-tighter mb-4">500<span className="text-primary">+</span></p>
                  <p className="text-sm font-bold uppercase tracking-widest text-text-body">Active Members</p>
                  <div className="h-[2px] w-12 bg-primary mt-6" />
                </div>
                <div>
                  <p className="text-6xl md:text-8xl font-black text-text-heading dark:text-white tracking-tighter mb-4">20<span className="text-primary">+</span></p>
                  <p className="text-sm font-bold uppercase tracking-widest text-text-body">Projects Built</p>
                  <div className="h-[2px] w-12 bg-primary mt-6" />
                </div>
              </div>
            </motion.div>

            {/* 03 / The Journey */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col md:flex-row gap-8 md:gap-16 items-start"
            >
              <div className="md:w-1/3 shrink-0">
                <p className="text-sm font-black uppercase tracking-[0.3em] text-primary">03 / The Journey</p>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-3xl md:text-4xl font-serif font-black text-text-heading dark:text-white leading-[1.2] mb-6">
                  From a small study group to a <span className="italic font-light text-primary">thriving community.</span>
                </h3>
                <div className="space-y-6 text-lg md:text-xl text-text-body dark:text-gray-400 font-medium leading-relaxed">
                  <p>
                    What began as a small group of passionate Computer Science students meeting to debug code late into the night has evolved into something much larger. We started by organizing small campus hackathons to solve local problems, quickly realizing the immense potential hidden within our peers.
                  </p>
                  <p>
                    Today, Techtonic Tribe is a massive movement. We've officially expanded into specialized tracks including AI, Mobile Development, and UI/UX. Through dedicated mentorship programs and industry partnerships, we are shaping the next generation of Ethiopian tech leaders.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
