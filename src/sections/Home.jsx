import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, Code2, Braces, Smartphone, Sparkles } from "lucide-react";
import { profile } from "../data/portfolio";

const tech = [
  { label: "React", Icon: Code2, style: "text-cyan-400" },
  { label: "JavaScript", Icon: Braces, style: "text-yellow-400" },
  { label: "Mobile", Icon: Smartphone, style: "text-violet-400" },
  { label: "AI", Icon: Sparkles, style: "text-pink-400" }
];

export default function Home() {
  return (
    <section id="home" className="hero-section scroll-mt-24">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="site-container relative grid min-h-[760px] items-center gap-14 pb-20 pt-36 lg:grid-cols-[1.05fr_.95fr] lg:pt-28">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            Open to suitable opportunities
          </p>
          <p className="mb-2 font-display text-2xl text-slate-300">Hello, I'm</p>
          <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-7xl">
            Kanimozhi <span className="gradient-text">Balaji</span>
          </h1>
          <h2 className="mt-6 font-display text-xl font-semibold text-slate-200 sm:text-2xl">{profile.role}</h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">{profile.summary}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="primary-button">Explore Projects <ArrowUpRight size={18} /></a>
            <a  href={`${import.meta.env.BASE_URL}Resume_Kanimozhi_2026.pdf`} download={"Resume_Kanimozhi_2026.pdf"} className="secondary-button"><Download size={17} /> Download Resume</a>
          </div>
          <div className="mt-9 flex items-center gap-3">
            <a className="social-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
            <a className="social-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
            <a className="social-button" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={19} /></a>
            <span className="ml-2 text-sm text-slate-400">{profile.location}</span>
          </div>
        </motion.div>

        <motion.div className="relative mx-auto w-full max-w-[540px]" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
          <div className="code-window">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex gap-2"><i className="h-3 w-3 rounded-full bg-rose-400" /><i className="h-3 w-3 rounded-full bg-amber-300" /><i className="h-3 w-3 rounded-full bg-emerald-400" /></div>
              <span className="text-xs text-slate-400">developer.js</span>
              <Code2 className="text-cyan-300" size={17} />
            </div>
            <div className="space-y-5 p-7 sm:p-9">
              <div className="font-mono text-sm text-slate-400">{"// Building useful digital experiences"}</div>
              <div className="font-mono text-lg leading-9 sm:text-xl">
                <p><span className="text-fuchsia-300">const</span> <span className="text-cyan-200">developer</span> = {"{"}</p>
                <p className="pl-6"><span className="text-violet-300">name</span>: <span className="text-emerald-300">"Kanimozhi"</span>,</p>
                <p className="pl-6"><span className="text-violet-300">focus</span>: <span className="text-emerald-300">"React & JavaScript"</span>,</p>
                <p className="pl-6"><span className="text-violet-300">building</span>: [</p>
                <p className="pl-12 text-emerald-300">"Web applications",</p>
                <p className="pl-12 text-emerald-300">"Mobile experiences",</p>
                <p className="pl-12 text-emerald-300">"AI-enabled products"</p>
                <p className="pl-6">]</p>
                <p>{"};"}</p>
              </div>
              <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
                {tech.map(({ label, Icon, style }) => <span key={label} className="tech-chip"><Icon size={15} className={style} />{label}</span>)}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-7 -left-5 hidden rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-2xl backdrop-blur sm:block">
            <p className="text-xs text-slate-400">Professional experience</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">~5 years</p>
          </div>
          <div className="absolute -right-5 -top-6 hidden rounded-2xl border border-cyan-300/20 bg-slate-900/90 p-4 shadow-2xl backdrop-blur sm:block">
            <Sparkles className="mb-2 text-cyan-300" size={20} />
            <p className="text-sm font-semibold text-white">Always learning</p>
          </div>
        </motion.div>
      </div>
      <a href="#about" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[.2em] text-slate-400 md:flex">Scroll to explore <ArrowDown size={14} /></a>
    </section>
  );
}