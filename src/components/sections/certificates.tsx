"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certificates = [
  {
    title: "Cloud Computing(NPTEL)",
    issuer: "Swayam",
    date: "Apr 2025",
    link: "https://drive.google.com/drive/u/0/folders/10uApvdt_qmNUBr3baPfXij7JwCksKjEi",
    image: "",
  },
  {
    title: "GfG-160",
    issuer: "Coursera",
    date: "Aug 2025",
    link: "https://drive.google.com/drive/folders/1jWt0d535brc-4vReOYWJmwZ2UFIFDL76?dmr=1&ec=wgc-drive-globalnav-goto",
    image: "",
  },
  {
    title: "Introduction to Python",
    issuer: "Infosys",
    date: "Jan 2024",
    link: "https://drive.google.com/drive/folders/1vXBwE7gAAZWh93ypKeTNJq6APHClgyy7?dmr=1&ec=wgc-drive-globalnav-goto",
    image: "",
  },
];

export function CertificatesSection() {
  return (
    <section id="certificates" className="py-20 bg-gray-50 dark:bg-navy-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Licenses & Certifications</h2>
          <div className="h-1 w-20 bg-emerald-500 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-navy-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md hover:border-emerald-500/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Award size={24} />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-snug">
                {cert.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">{cert.issuer}</p>
              
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {cert.date}
                </span>
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-emerald-500 hover:text-emerald-600 flex items-center gap-1 text-sm font-medium transition-colors"
                >
                  Show credential <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
