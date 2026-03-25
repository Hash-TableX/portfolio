"use client";

import { motion } from "framer-motion";
import { Code2, MonitorPlay, Layers, Cpu } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code2 size={24} />,
    skills: [
      { name: "C++", level: 90 },
      { name: "JavaScript", level: 85 },
    ],
  },
  {
    title: "Frontend Development",
    icon: <MonitorPlay size={24} />,
    skills: [
      { name: "React.js / Next.js", level: 88 },
      { name: "Tailwind CSS", level: 95 },
      { name: "HTML / CSS", level: 95 },
    ],
  },
  {
    title: "Backend Development",
    icon: <Cpu size={24} />,
    skills: [
      { name: "Node.js / Express", level: 82 },
      { name: "MongoDB", level: 80 },
      { name: "SQL (Postgres, MySQL)", level: 75 },
      { name: "RESTful APIs", level: 85 },
    ],
  },
  {
    title: "Tools & Others",
    icon: <Layers size={24} />,
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 65 },
      { name: "Vs Code", level: 90 },
    ],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-navy-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Technical Skills</h2>
          <div className="h-1 w-20 bg-emerald-500 rounded-full mx-auto"></div>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            My toolkit for building reliable software and stunning digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-navy-950 p-6 md:p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full relative"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + idx * 0.1, ease: "easeOut" }}
                      >
                        <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]"></div>
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
