import { Code2, Github, Linkedin } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)] py-7">
      <div className="site-container flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <a href="#home" className="flex items-center gap-2 font-display font-bold"><Code2 className="text-accent" /> Kanimozhi Balaji</a>
        <p className="text-xs text-muted">© {new Date().getFullYear()} Kanimozhi Balaji. All rights reserved.</p>
        <div className="flex gap-4"><a className="footer-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a className="footer-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a></div>
      </div>
    </footer>
  );
}