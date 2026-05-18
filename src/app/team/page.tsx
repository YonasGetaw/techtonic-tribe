"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// Custom SVG Icons
const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
  </svg>
);

const FOUNDERS = [
  { id: 1, name: "Dagmawi Yohannes", role: "Founder", image: "/team/dagmawi.png", socials: { linkedin: "https://linkedin.com/in/dagmawi-y-hailu/", github: "https://github.com/dagmawibabi" } },
  { id: 2, name: "Nathnael Mengistu", role: "Founder", image: "/team/founder2.png", socials: { linkedin: "#", github: "#" } },
  { id: 3, name: "Bereket Kinfe", role: "Founder", image: "/team/founder3.png", socials: { linkedin: "#", github: "#" } },
  { id: 4, name: "Hiro Worku", role: "Founder", image: "/team/founder4.png", socials: { linkedin: "#", github: "#" } },
  { id: 5, name: "Natnael Tadesse", role: "Founder", image: "/team/founder5.png", socials: { linkedin: "#", github: "#" } },
  { id: 6, name: "Habtemariyam Kibru", role: "Founder", image: "/team/founder6.png", socials: { linkedin: "#", github: "#" } },
  { id: 7, name: "Natnael Belayneh", role: "Founder", image: "/team/founder7.png", socials: { linkedin: "#", github: "#" } },
  { id: 8, name: "Ephrame Belaineh", role: "Founder", image: "/team/founder8.png", socials: { linkedin: "#", github: "#" } },
  { id: 9, name: "Ruth Abiti", role: "Founder", image: "/team/founder9.png", socials: { linkedin: "#", github: "#" } },
  { id: 10, name: "Esrael Wendimu", role: "Founder", image: "/team/founder10.png", socials: { linkedin: "#", github: "#" } },
];

const TEAM_MEMBERS = [
  { id: 11, name: "Fitsum Helina", role: "Web Dev Lead", image: "/team/fitsum_v3.png", socials: { linkedin: "https://linkedin.com/in/fitsumhelina", github: "https://github.com/Fitsumhelina" } },
  { id: 12, name: "Yeabsira Behailu", role: "AI Researcher", image: "/team/team2.jpg", socials: { linkedin: "https://linkedin.com/in/yeabsira-behailu-19504b285", github: "https://github.com/yeab-B" } },
  { id: 13, name: "Betelhem Hiluf", role: "UI/UX Designer", image: "/team/team3.png", socials: { linkedin: "https://linkedin.com/in/betelhem-hiluf-b342143", github: "https://github.com/betel1221" } },
  { id: 14, name: "Besufekad Zenebe", role: "Mobile App Dev", image: "/team/team4.png", socials: { linkedin: "https://linkedin.com/in/besu-ze-b5935b364", github: "https://github.com/BesuDev195" } },
  { id: 15, name: "Kalkidan K/mariam", role: "Backend Engineer", image: "/team/team5_new.png", socials: { linkedin: "https://linkedin.com/in/kal-kidan-025a44322", github: "https://github.com/kalkidan1919" } },
  { id: 16, name: "Mieraf Abebe", role: "Frontend Dev", image: "/team/team6.png", socials: { linkedin: "https://linkedin.com/in/mieraf-abebe-971ba1323", github: "https://github.com/MierafA12" } },
  { id: 17, name: "Nardos Anteneh", role: "Data Scientist", image: "/team/team7.png", socials: { linkedin: "https://linkedin.com/in/nardosanteneh", github: "https://github.com/nard0s" } },
  { id: 18, name: "Fitsum Enunu", role: "Graphic Designer", image: "/team/team8.jpg", socials: { linkedin: "https://linkedin.com/in/fitsumenunu", github: "https://github.com/FITSUMHUB" } },
  { id: 19, name: "Hailemeskel Getaneh", role: "Cloud Architect", image: "/team/team9.png", socials: { linkedin: "", github: "https://github.com/Hailemeskel-Getaneh" } },
  { id: 20, name: "Tinbite Elias", role: "Cybersecurity Lead", image: "/team/team10_tnbit.png", socials: { linkedin: "https://linkedin.com/in/tinbite-elias", github: "https://github.com/tinbit25" } },
  { id: 21, name: "Yonas Getaw", role: "QA Tester", image: "/team/team11.png", socials: { linkedin: "https://linkedin.com/in/yonas-getaw-a66710374", github: "https://github.com/YonasGetaw" } },
  { id: 22, name: "Yonas Leykun", role: "Project Manager", image: "/team/team12.png", socials: { linkedin: "https://linkedin.com/in/yonas-leykun", github: "https://github.com/yonasleykun27" } },
  { id: 23, name: "Kalkidan Behailu", role: "Team Member", image: "/team/kalkidan_b.jpg", socials: { linkedin: "https://linkedin.com/in/kalkidan-behailu-989144318", github: "https://github.com/KALU56" } },
  { id: 24, name: "Melat Kassahun", role: "Team Member", image: "/team/team13.jpg", socials: { linkedin: "", github: "https://github.com/melatananu" } },
  { id: 25, name: "Natnael Ermiyas", role: "Team Member", image: "/team/natnael_ermiyas_v2.jpg", socials: { linkedin: "https://www.linkedin.com/in/natnael-ermiyas-536196397", github: "https://github.com/ethcocoder" } },
];

export default function TeamPage() {  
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
              OUR PEOPLE
            </motion.p>

            {/* Main Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-black text-[#1a365d] dark:text-white text-center mb-8 tracking-tight"
            >
              MEET THE TRIBE.
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-text-body dark:text-gray-400 text-center max-w-2xl font-medium mb-10"
            >
              The passionate minds and dedicated leaders driving Techtonic Tribe forward.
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

        {/* FOUNDERS SECTION */}
        <div className="mb-32">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-text-heading dark:text-white">Founders</h2>
            <div className="flex-1 h-[1px] bg-gray-200 dark:bg-white/10"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 lg:gap-8">
            {FOUNDERS.map((member) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                key={member.id}
                className="group flex flex-col items-center rounded-[2rem] bg-gray-50 dark:bg-[#111827] border border-gray-200/50 dark:border-white/10 p-6 hover:border-primary/50 transition-colors shadow-lg relative overflow-hidden text-center"
              >
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-white dark:border-[#011C16] shadow-xl group-hover:scale-105 transition-transform duration-500 z-10">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    {member.socials.linkedin && (
                      <a href={member.socials.linkedin} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary hover:scale-110 transition-transform">
                        <LinkedinIcon className="w-4 h-4 fill-current" />
                      </a>
                    )}
                    {member.socials.github && (
                      <a href={member.socials.github} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary hover:scale-110 transition-transform">
                        <GithubIcon className="w-4 h-4 fill-current" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-text-heading dark:text-white mb-1">
                    {member.name}
                  </h3>

                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* TEAM MEMBERS SECTION */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-text-heading dark:text-white">Current Team</h2>
            <div className="flex-1 h-[1px] bg-gray-200 dark:bg-white/10"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {TEAM_MEMBERS.map((member) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                key={member.id}
                className="group flex flex-col items-center rounded-[2rem] bg-gray-50 dark:bg-[#111827] border border-gray-200/50 dark:border-white/10 p-6 hover:border-primary/50 transition-colors shadow-lg relative overflow-hidden text-center"
              >
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-white dark:border-[#011C16] shadow-xl group-hover:scale-105 transition-transform duration-500 z-10">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    {member.socials.linkedin && (
                      <a href={member.socials.linkedin} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary hover:scale-110 transition-transform">
                        <LinkedinIcon className="w-4 h-4 fill-current" />
                      </a>
                    )}
                    {member.socials.github && (
                      <a href={member.socials.github} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary hover:scale-110 transition-transform">
                        <GithubIcon className="w-4 h-4 fill-current" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-text-heading dark:text-white mb-1">
                    {member.name}
                  </h3>

                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
