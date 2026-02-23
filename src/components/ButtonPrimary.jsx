export default function ButtonPrimary({
  children,
  href = "#",
  className = "",
  variant = "solid", // solid | outline
}) {
  const base =
    "group inline-flex items-center gap-3 px-9 py-4 font-sans text-[0.85rem] font-semibold tracking-[0.08em] uppercase transition-all duration-400";

  const solid =
    "bg-gold text-navy-deep hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(201,169,110,0.2)]";

  const outline =
    "bg-transparent border border-gold text-gold hover:bg-gold hover:text-navy-deep hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(201,169,110,0.2)]";

  return (
    <a href={href} className={`${base} ${variant === "outline" ? outline : solid} ${className}`}>
      {children}
      <span className="transition-transform group-hover:translate-x-1">→</span>
    </a>
  );
}
