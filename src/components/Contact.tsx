"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setErrorMessage('Database connection missing.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    
    try {
      const name = `${formData.firstName} ${formData.lastName}`.trim();
      const { error } = await supabase
        .from('messages')
        .insert([{ 
          name, 
          email: formData.email, 
          subject: formData.subject, 
          message: formData.message 
        }]);

      if (error) throw error;
      
      setStatus('success');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: ''
      });

      setTimeout(() => setStatus('idle'), 5000);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Failed to send message.');
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-[#03251D] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 text-text-heading dark:text-white"
          >
            Collaborate With <span className="text-primary">Us</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl font-medium leading-relaxed text-gray-600 dark:text-gray-400 max-w-2xl mx-auto tracking-wide"
          >
            Have a vision you want to bring to life? We welcome technical inquiries, strategic partnerships, and new opportunities to build impactful solutions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start">
          
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="rounded-3xl bg-gray-50 dark:bg-[#111827] border border-gray-100 dark:border-white/5 p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-text-heading dark:text-white">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-heading dark:text-white mb-1">Our Location</h4>
                    <p className="text-text-body dark:text-gray-300">Debre Berhan University<br/>Lab 18</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-heading dark:text-white mb-1">Email Us</h4>
                    <p className="text-text-body dark:text-gray-300">hello@techtonictribe.edu.et</p>
                  </div>
                </div>

              </div>
            </div>
            
            {/* Map */}
            <div className="h-64 rounded-3xl overflow-hidden border border-gray-100 dark:border-white/5 shadow-xl relative group flex items-center justify-center">
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300 z-10 pointer-events-none" />
              
              {/* Techtonic Tribe Label Overlay */}
              <div className="absolute z-20 pointer-events-none -translate-y-8 flex flex-col items-center opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                <span className="bg-white dark:bg-[#0A1A17] px-3 py-1.5 rounded-lg shadow-lg text-primary font-black text-sm border-2 border-primary mb-1 whitespace-nowrap">
                  Techtonic Tribe
                </span>
                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-primary"></div>
              </div>

              <iframe 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                scrolling="no" 
                src="https://www.openstreetmap.org/export/embed.html?bbox=39.525%2C9.675%2C39.555%2C9.705&layer=mapnik&marker=9.6896%2C39.5401" 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 absolute inset-0"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white/60 dark:bg-[#111827] backdrop-blur-2xl border border-white/20 dark:border-white/10 p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-hover/10 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3" />

            <h3 className="text-3xl font-black mb-2 text-text-heading dark:text-white">Let's Talk</h3>
            <p className="text-text-body dark:text-gray-400 mb-8 font-medium">We usually respond within 24 hours.</p>

            {status === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 flex items-center gap-3 text-green-700 dark:text-green-400">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <p className="font-medium text-sm">Message sent successfully! We'll be in touch soon.</p>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex items-center gap-3 text-red-700 dark:text-red-400">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="font-medium text-sm">{errorMessage}</p>
              </div>
            )}

            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative group">
                  <input 
                    type="text" 
                    id="firstName" 
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 px-0 py-2 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors"
                  />
                  <label htmlFor="firstName" className="absolute left-0 top-2 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold">First Name</label>
                </div>
                <div className="relative group">
                  <input 
                    type="text" 
                    id="lastName" 
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 px-0 py-2 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors"
                  />
                  <label htmlFor="lastName" className="absolute left-0 top-2 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold">Last Name</label>
                </div>
              </div>
              
              <div className="relative group">
                <input 
                  type="email" 
                  id="email" 
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 px-0 py-2 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors"
                />
                <label htmlFor="email" className="absolute left-0 top-2 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold">Email Address</label>
              </div>

              <div className="relative group">
                <input 
                  type="text" 
                  id="subject" 
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 px-0 py-2 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors"
                />
                <label htmlFor="subject" className="absolute left-0 top-2 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold">Subject</label>
              </div>

              <div className="relative group pt-2">
                <textarea 
                  id="message" 
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-white/10 px-0 py-2 text-text-heading dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors resize-none"
                ></textarea>
                <label htmlFor="message" className="absolute left-0 top-2 text-text-body dark:text-gray-400 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:-top-4 transition-all duration-300 font-semibold">Your Message</label>
              </div>

              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-4 mt-4 flex items-center justify-center gap-3 rounded-xl bg-primary hover:bg-accent-hover text-white font-bold transition-all duration-300 group shadow-xl shadow-primary/25 hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
                <Send className="w-5 h-5 group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform duration-300" />
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
