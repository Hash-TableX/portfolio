import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-navy-950 border-t border-gray-200 dark:border-gray-800/50 py-12 mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="text-2xl font-bold tracking-tighter">
              Harsh<span className="text-emerald-500">.</span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 mt-2 text-center md:text-left text-sm max-w-xs">
              A Passionate CSE Student & Aspiring Software Engineer building digital experiences.
            </p>
          </div>

          <div className="flex gap-4">
            <SocialLink href="https://github.com/Hash-TableX" icon={<Github size={20} />} label="GitHub" />
            <SocialLink href="https://www.linkedin.com/in/harsh-raj-050618297/" icon={<Linkedin size={20} />} label="LinkedIn" />
            <SocialLink href="https://x.com/harsh_sing90036" icon={<Twitter size={20} />} label="Twitter" />
            <SocialLink href="https://harshraj10122003@gmail.com" icon={<Mail size={20} />} label="Email" />
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800/50 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <p>© {currentYear} Harsh Raj. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#about" className="hover:text-emerald-500 transition-colors">About</Link>
            <Link href="#projects" className="hover:text-emerald-500 transition-colors">Projects</Link>
            <Link href="#contact" className="hover:text-emerald-500 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 transition-all duration-300 hover:-translate-y-1"
    >
      {icon}
    </a>
  );
}
