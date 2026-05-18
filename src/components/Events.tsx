"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

const EVENTS = [
  {
    title: "Annual Hackathon 2024",
    type: "Hackathon",
    date: "Dec 15, 2024",
    time: "48 Hours",
    location: "DBU Main Campus",
    description: "Join us for 48 hours of intense coding, innovation, and networking. Build solutions for real-world problems and win amazing prizes.",
    status: "Upcoming",
  },
  {
    title: "Intro to React Bootcamp",
    type: "Workshop",
    date: "Nov 20, 2024",
    time: "2:00 PM - 5:00 PM",
    location: "Block 45, Lab 2",
    description: "A beginner-friendly workshop on building modern web applications using React.js. No prior experience required.",
    status: "Registration Open",
  },
  {
    title: "AI & Future of Tech Panel",
    type: "Seminar",
    date: "Nov 05, 2024",
    time: "10:00 AM - 12:00 PM",
    location: "Main Auditorium",
    description: "A panel discussion with industry experts on how AI is shaping the future of software engineering and design.",
    status: "Completed",
  }
];

export function Events() {
  return (
    <section id="events" className="py-24 bg-white dark:bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-6 text-text-heading"
            >
              Upcoming Events
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl font-medium leading-relaxed text-gray-600 dark:text-gray-400 tracking-wide"
            >
              Join our community gatherings, workshops, and hackathons to learn, build, and connect.
            </motion.p>
          </div>
          
          <Link
            href="/events"
            className="hidden md:flex items-center gap-2 text-primary hover:text-accent-hover font-semibold transition-colors group"
          >
            View All Events 
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="flex flex-col gap-6">
          {EVENTS.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col md:flex-row gap-6 p-6 md:p-8 rounded-3xl bg-white dark:bg-[#111827] border border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-gray-900 hover:border-primary/20 transition-all duration-300"
            >
              {/* Date Block */}
              <div className="flex flex-row md:flex-col items-center justify-center md:min-w-[120px] p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-white/5 shadow-sm">
                <span className="text-primary font-bold text-sm uppercase tracking-wider mb-0 md:mb-1 mr-2 md:mr-0">
                  {event.date.split(' ')[0]}
                </span>
                <span className="text-2xl md:text-4xl font-bold text-text-heading">
                  {event.date.split(' ')[1].replace(',', '')}
                </span>
              </div>

              {/* Event Details */}
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    event.status === 'Upcoming' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                    event.status === 'Registration Open' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                  }`}>
                    {event.status}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary dark:bg-primary/20">
                    {event.type}
                  </span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-text-heading group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                
                <p className="text-text-body mb-4 max-w-3xl">
                  {event.description}
                </p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-text-body/80 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-primary" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-primary" />
                    {event.location}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex items-center md:justify-end mt-4 md:mt-0">
                <button className="w-full md:w-auto px-6 py-3 rounded-xl bg-white dark:bg-gray-800 text-text-heading font-semibold hover:text-primary border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300">
                  {event.status === 'Completed' ? 'View Gallery' : 'Register Now'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <Link
          href="/events"
          className="mt-8 w-full md:hidden flex items-center justify-center gap-2 text-primary font-semibold py-4"
        >
          View All Events 
          <ArrowRight className="w-5 h-5" />
        </Link>

      </div>
    </section>
  );
}
