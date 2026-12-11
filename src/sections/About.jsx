import { motion } from "framer-motion";
import { ArrowUpRight, Lightbulb, Target, Users } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { profile, education } from "../data/portfolio";

const values = [
  { Icon: Target, title: "User-focused", text: "Creating clear and practical experiences for people." },
  { Icon: Lightbulb, title: "Curious mindset", text: "Continuously learning tools and technologies." },
  { Icon: Users, title: "Team collaboration", text: "Working with others to deliver thoughtful solutions." }
];

export default function About() {
  return (
    <section id="about" className="section-pad scroll-mt-24">
      <div className="site-container">
        <SectionHeading eyebrow="A little introduction" title="About Me" description="A frontend-focused engineer who enjoys building useful products and learning across the stack." />
        <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <motion.div className="surface-card p-7 sm:p-9" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-lg leading-8 text-muted">{profile.about}</p>
            <p className="mt-5 leading-8 text-muted">My professional experience has included publishing technology, education, e-commerce and recruitment applications. Alongside that work, I build personal and collaborative projects involving web, mobile, backend and AI integrations.</p>
            <div className="mt-8 border-t border-[var(--line)] pt-6">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-accent">Education</p>
              <h3 className="mt-3 font-display text-lg font-semibold">{education.degree}</h3>
              <p className="mt-1 text-sm text-muted">{education.institution}</p>
              <p className="mt-2 text-sm text-muted">{education.period} <span className="mx-2">•</span> {education.result}</p>
            </div>
          </motion.div>
          <div className="grid gap-4">
            {values.map(({ Icon, title, text }, i) => (
              <motion.div key={title} className="surface-card flex items-start gap-5 p-6" initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * .08 }} viewport={{ once: true }}>
                <span className="icon-tile"><Icon size={22} /></span>
                <div><h3 className="font-display text-lg font-semibold">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}