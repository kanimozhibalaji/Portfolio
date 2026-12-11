import { motion } from "framer-motion";
import { ArrowUpRight, Github, HeartPulse, Wallet, Sparkles, FileText, ExternalLink } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/portfolio";

const icons = { wallet: Wallet, heart: HeartPulse, sparkles: Sparkles, file: FileText };

export default function Projects() {
  return (
    <section id="projects" className="section-pad section-tint scroll-mt-24">
      <div className="site-container">
        <SectionHeading eyebrow="Selected work" title="Projects & Contributions" description="A selection of personal projects and professional project experience. Contribution details are kept specific to my role." />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = icons[project.icon] || Sparkles;
            return (
              <motion.article key={project.name} className="project-card group" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * .07 }} viewport={{ once: true }}>
                <div className="flex items-start justify-between">
                  <div className="project-icon"><Icon size={25} /></div>
                  <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-muted">{project.status}</span>
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[.16em] text-accent">{project.type}</p>
                <h3 className="mt-2 font-display text-2xl font-bold">{project.name}</h3>
                <p className="mt-4 min-h-[84px] leading-7 text-muted">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map(tag => <span className="skill-pill" key={tag}>{tag}</span>)}
                </div>
                <div className="mt-7 border-t border-[var(--line)] pt-5">
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:gap-3">View GitHub repository <Github size={16} /></a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-sm text-muted">Project details available on request <ArrowUpRight size={16} /></span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}