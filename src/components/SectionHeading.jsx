export default function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`mb-10 ${centered ? "text-center" : ""}`}>
      {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-accent">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {description && <p className={`mt-4 max-w-2xl text-base leading-7 text-muted ${centered ? "mx-auto" : ""}`}>{description}</p>}
    </div>
  );
}