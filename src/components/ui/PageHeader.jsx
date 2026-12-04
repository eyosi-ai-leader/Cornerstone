export default function PageHeader({ eyebrow, title, text }) {
  return (
    <section className="bg-cream py-14 md:py-16">
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mb-3 max-w-3xl text-[clamp(34px,4.6vw,50px)] font-extrabold leading-[1.1] tracking-tight">
          {title}
        </h1>
        {text && <p className="lead mb-0">{text}</p>}
      </div>
    </section>
  );
}