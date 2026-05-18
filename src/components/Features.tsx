"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const FEATURES = [
  {
    title: "Comprehensive Courses",
    description: "From beginner Python to advanced Next.js & Supabase full-stack development, our curriculum is designed to make you industry-ready.",
  },
  {
    title: "Epic Hackathons",
    description: "Test your skills under pressure. Compete in 48-hour challenges with real-world problems and huge prizes.",
  },
  {
    title: "Project Incubation",
    description: "We don't just teach. We provide mentorship and resources to turn your startup idea into a working prototype.",
  }
]

export function Features() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white dark:bg-[#011C16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Column - Text Content */}
          <div className="flex flex-col">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-black text-[#1F2937] dark:text-white mb-6"
            >
              Why Techtonic Tribe?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl font-medium leading-relaxed tracking-wide text-gray-600 dark:text-gray-400 mb-12"
            >
              We are an ecosystem designed to accelerate your tech career through continuous learning, building, and networking.
            </motion.p>

            <div className="flex flex-col space-y-10 mb-12">
              {FEATURES.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                >
                  <h3 className="text-xl font-bold text-[#111827] dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-lg font-medium leading-relaxed tracking-wide text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <Link href="/about" className="bg-[#008B74] hover:bg-[#006b59] text-white px-6 py-3 rounded-md font-medium inline-flex items-center transition-colors shadow-sm">
                Learn more <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>

          </div>

          {/* Right Column - Illustration/Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="w-full flex justify-center lg:justify-end"
          >
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-full max-w-[550px] aspect-[1024/682]"
            >
              {/* Light Mode Image */}
              <img
                src="/laptop-light.png"
                alt="Techtonic Tribe Illustration"
                className="absolute inset-0 w-full h-full object-cover dark:hidden"
              />
              {/* Dark Mode Image */}
              <img
                src="/laptop-dark.jpg"
                alt="Techtonic Tribe Robot Illustration"
                className="absolute inset-0 w-full h-full object-cover hidden dark:block"
              />
            </motion.div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}
