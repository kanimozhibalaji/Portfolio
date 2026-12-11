import { motion } from "framer-motion";
import { BriefcaseBusiness, MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section-pad scroll-mt-24">
      <div className="site-container">
        <SectionHeading eyebrow="Career journey" title="Professional Experience" description="A snapshot of my professional development and the application domains I've contributed to." />
        <div className="relative ml-2 space-y-7 border-l border-[var(--line-strong)] pl-8 sm:ml-4 sm:pl-10">
          {experience.map((job, index) => (
            <motion.article key={job.company} className="surface-card relative p-6 sm:p-8" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: index * .1 }} viewport={{ once: true }}>
              <span className="timeline-dot" />
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-3"><span className="icon-tile !h-10 !w-10"><BriefcaseBusiness size={19} /></span><div><h3 className="font-display text-xl font-bold">{job.company}</h3><p className="mt-1 font-medium text-accent">{job.role}</p></div></div>
                  <p className="mt-4 flex items-center gap-2 text-sm text-muted"><MapPin size={14} />{job.location}</p>
                </div>
                <span className="w-fit rounded-full border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-2 text-xs font-semibold text-muted">{job.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {job.points.map(point => <li key={point} className="flex gap-3 text-sm leading-7 text-muted"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{point}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}