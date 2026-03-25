"use client";

import { motion } from "framer-motion";
import { Download, Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Software Engineering Intern",
    company: "Tech Innovators Inc.",
    duration: "May 2025 - Present",
    description: "Developing scalable microservices using Node.js and React. Enhancing system performance by 30%.",
  },
  {
    role: "Freelance Web Developer",
    company: "Self-Employed",
    duration: "Jan 2024 - Apr 2025",
    description: "Built responsive and high-performance websites for multiple clients using modern web technologies.",
  },
];

export function ResumeSection() {
  return (
    <section id="resume" className="py-20 bg-gray-50 dark:bg-navy-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">My Experience</h2>
            <div className="h-1 w-20 bg-emerald-500 rounded-full"></div>
            <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl">
              A brief timeline of my professional career and development journey.
            </p>
          </motion.div>

          <motion.a
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-navy-950 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm hover:border-emerald-500 hover:text-emerald-500 font-medium transition-all group"
          >
            <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
            Download Resume
          </motion.a>
        </div>

        <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3 md:ml-6 mt-8 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="hidden md:block absolute left-[-4.5rem] top-1 text-sm text-gray-500 dark:text-gray-400 font-medium w-16 text-right">
                {exp.duration.split(" - ")[0]}
              </div>
              <div className="absolute left-[-24px] bg-white dark:bg-navy-950 border-4 border-gray-50 dark:border-navy-900 shadow-sm w-12 h-12 rounded-full flex items-center justify-center -translate-x-1/2 md:translate-x-[-1.5rem]">
                <Briefcase size={20} className="text-emerald-500" />
              </div>

              <div className="bg-white dark:bg-navy-950 p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow ml-6 md:ml-12">
                <span className="md:hidden flex items-center gap-2 text-xs font-semibold text-emerald-500 mb-2 uppercase tracking-wider">
                  <Calendar size={14} /> {exp.duration}
                </span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                <h4 className="text-emerald-500 font-medium mb-3">{exp.company}</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
