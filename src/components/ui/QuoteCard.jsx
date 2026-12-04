export default function QuoteCard({ quote, author, className = "" }) {
  return (
    <div className={`flex flex-col justify-center rounded-[28px] bg-navy p-8 md:p-11 ${className}`}>
      <p className="mb-4 text-xl font-bold leading-snug text-white md:text-2xl">“{quote}”</p>
      <b className="text-gold">{author}</b>
    </div>
  );
}