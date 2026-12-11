import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="section-pad scroll-mt-24">
      <div className="site-container">
        <SectionHeading eyebrow="Let's connect" title="Get In Touch" description="I'm interested in suitable software engineering opportunities and conversations about building useful products." centered />
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          <a className="contact-card" href={`mailto:${profile.email}`}><span className="icon-tile"><Mail /></span><span><small>Email</small><strong>{profile.email}</strong></span><ArrowUpRight className="ml-auto" /></a>
          <a className="contact-card" href={`tel:${profile.phone.replaceAll(" ", "")}`}><span className="icon-tile"><Phone /></span><span><small>Phone</small><strong>{profile.phone}</strong></span><ArrowUpRight className="ml-auto" /></a>
          <a className="contact-card" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="icon-tile"><Linkedin /></span><span><small>LinkedIn</small><strong>Connect professionally</strong></span><ArrowUpRight className="ml-auto" /></a>
          <a className="contact-card" href={profile.github} target="_blank" rel="noreferrer"><span className="icon-tile"><Github /></span><span><small>GitHub</small><strong>Explore my repositories</strong></span><ArrowUpRight className="ml-auto" /></a>
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-muted"><MapPin size={16} />{profile.location}</p>
      </div>
    </section>
  );
}