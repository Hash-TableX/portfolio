"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "Home-Services-Booking",
    description: "A scalable backend system for a Home Services Booking platform using Node.js and Express. Features user authentication, service management, booking scheduling, and order tracking.",
    tech: ["Node.js", "Express", "MongoDB"],
    github: "https://github.com/Hash-TableX/Home-Services-Booking",
    live: "https://homeservicesbooking.vercel.app/",
  },
  {
    title: "Portfolio Website",
    description: "A modern, responsive personal portfolio built with Next.js, Tailwind CSS, and Framer Motion. Features dark mode, smooth scrolling, and dynamic animations.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    github: "https://github.com/harsh/portfolio",
    live: "https://harsh-portfolio.vercel.app",
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-background border-t border-gray-100 dark:border-gray-800/50">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-baseline justify-between mb-16 gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Featured Projects</h2>
            <div className="h-1 w-20 bg-emerald-500 rounded-full"></div>
          </div>
          <a href="https://github.com/harsh" target="_blank" rel="noopener noreferrer" className="text-emerald-500 hover:text-emerald-600 font-medium flex items-center gap-2 group transition-colors">
            View full archive <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-gray-50 dark:bg-navy-950 rounded-2xl p-6 md:p-8 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="text-emerald-500">
                  <Folder size={40} className="stroke-1" />
                </div>
                <div className="flex items-center gap-4">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-emerald-500 transition-colors" aria-label="GitHub Repository">
                      <Github size={22} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-emerald-500 transition-colors" aria-label="Live Demo">
                      <ExternalLink size={22} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-emerald-500 transition-colors">
                {project.live ? (
                  <a href={project.live} target="_blank" rel="noopener noreferrer">{project.title}</a>
                ) : (
                  project.title
                )}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>

              <ul className="flex flex-wrap gap-3 mt-auto pt-6 border-t border-gray-200 dark:border-gray-800/50">
                {project.tech.map((tech, i) => (
                  <li key={i} className="text-xs font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded">
                    {tech}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
