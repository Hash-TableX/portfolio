"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ChevronDown, Code2, Terminal, Cpu, Database } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100/20 via-background to-background dark:from-emerald-900/20 dark:via-background dark:to-background"></div>
      
      {/* Floating Icons Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingIcon icon={<Code2 size={40} />} className="top-[20%] left-[15%] text-emerald-500/20" delay={0} />
        <FloatingIcon icon={<Terminal size={50} />} className="top-[60%] left-[10%] text-blue-500/20" delay={2} />
        <FloatingIcon icon={<Cpu size={45} />} className="top-[30%] right-[20%] text-purple-500/20" delay={1} />
        <FloatingIcon icon={<Database size={35} />} className="top-[70%] right-[15%] text-emerald-500/20" delay={3} />
      </div>

      <div className="container px-4 md:px-6 flex flex-col items-center text-center space-y-8 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600 dark:text-emerald-400"
        >
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
          Available for new opportunities
        </motion.div>
        
        <motion.h1 
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Hello, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-emerald-300">Harsh</span>
        </motion.h1>

        <motion.div
          className="text-xl sm:text-2xl md:text-3xl text-gray-600 dark:text-gray-300 font-medium h-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <TypeAnimation
            sequence={[
              "A Passionate CSE Student",
              2000,
              "An Aspiring Software Engineer",
              2000,
              "A Creative Problem Solver",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        <motion.p
          className="max-w-[600px] text-gray-500 dark:text-gray-400 md:text-xl/relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          I specialize in building exceptional digital experiences. Currently, I&apos;m focused on mastering full-stack development and creating modern, responsive applications.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Link
            href="#projects"
            className="inline-flex items-center justify-center rounded-md bg-emerald-500 px-8 py-3 text-sm font-medium text-white shadow hover:bg-emerald-600 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500"
          >
            View Projects
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-navy-950 px-8 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 shadow-sm hover:bg-gray-100 dark:hover:bg-navy-900 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-300 dark:focus-visible:ring-gray-700"
          >
            Contact Me
          </Link>
        </motion.div>
      </div>

      {/* Scroll Down Cue */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-400 gap-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <span className="text-xs font-medium uppercase tracking-widest hidden sm:block">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}

function FloatingIcon({ icon, className, delay }: { icon: React.ReactNode; className: string; delay: number }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ y: 0, opacity: 0 }}
      animate={{ 
        y: [0, -20, 0],
        opacity: [0.5, 0.8, 0.5],
        rotate: [0, 10, -10, 0]
      }}
      transition={{ 
        repeat: Infinity,
        duration: 6,
        delay: delay,
        ease: "easeInOut"
      }}
    >
      {icon}
    </motion.div>
  );
}
