"use client";

import { motion } from "framer-motion";
import { Star, Zap, Code } from "lucide-react";

const achievements = [
  {
    title: "Global Rank 250 in LeetCode Weekly Contest",
    description: "Achieved a top 250 global rank out of 30,000+ participants in LeetCode Weekly Contest 400. Solved all 4 questions in under 45 minutes.",
    icon: <Code size={24} />,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Open Source Contributor",
    description: "Contributed features and bug fixes to major open-source repositories including React and Tailwind CSS.",
    icon: <Zap size={24} />,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
];

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 bg-white dark:bg-background border-t border-gray-100 dark:border-gray-800/50">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Awards & Achievements</h2>
          <div className="h-1 w-20 bg-emerald-500 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-navy-950 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group hover:shadow-lg transition-all"
            >
              {/* Decorative background element */}
              <div className={`absolute -right-8 -top-8 w-24 h-24 rounded-full ${achievement.bg} blur-2xl group-hover:scale-150 transition-transform duration-500`}></div>
              
              <div className={`w-14 h-14 rounded-xl ${achievement.bg} ${achievement.color} flex items-center justify-center mb-6 relative z-10`}>
                {achievement.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 relative z-10">
                {achievement.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 relative z-10">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
