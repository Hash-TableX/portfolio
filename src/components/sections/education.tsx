"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Trophy } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Lovely professional University",
    duration: "2023 - 2027",
    achievements: [
      "CGPA: 7.6/10.0 (Current)",
    ],
  },
  {
    degree: "Senior Secondary Education (Class XII)",
    institution: "Gurukul Vidyapeeth",
    duration: "2021 - 2023",
    achievements: [
      "Percentage: 82%",
    ],
  },
];

export function EducationSection() {
  return (
    <section id="education" className="py-20 bg-white dark:bg-background border-t border-gray-100 dark:border-gray-800/50">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Education</h2>
          <div className="h-1 w-20 bg-emerald-500 rounded-full mx-auto"></div>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            My academic journey and major scholastic achievements.
          </p>
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 dark:before:via-gray-700 before:to-transparent">
          {education.map((edu, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              {/* Icon */}
               <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-background bg-emerald-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 transition-transform duration-300 group-hover:scale-110">
                <GraduationCap size={18} />
              </div>

              {/* Card */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-gray-50 dark:bg-navy-950 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-500 mb-2">
                  <Calendar size={14} />  
                  <span>{edu.duration}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{edu.degree}</h3>
                <h4 className="text-gray-600 dark:text-gray-300 font-medium mb-4">{edu.institution}</h4>

                <ul className="space-y-2 text-gray-500 dark:text-gray-400 text-sm">
                  {edu.achievements.map((achievement, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <Trophy size={14} className="mt-1 text-emerald-400 shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
