export default function SectionHeading({ eyebrow, title, className }) {
  return (
    <div className={className}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
    </div>
  );
}