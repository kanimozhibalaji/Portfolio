import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="section-pad section-tint scroll-mt-24">
      <div className="site-container">
        <SectionHeading eyebrow="What I work with" title="Technical Skills" description="Technologies and tools I have used professionally or explored through project development." />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group, index) => (
            <motion.div key={group.group} className="surface-card p-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * .06 }} viewport={{ once: true }}>
              <h3 className="mb-5 flex items-center gap-3 font-display text-lg font-semibold"><span className="h-2 w-2 rounded-full bg-accent" />{group.group}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map(item => <span className="skill-pill" key={item}>{item}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted">Skills represent a mix of professional experience and personal project exposure.</p>
      </div>
    </section>
  );
}