// src/components/SectionLabel.jsx

export default function SectionLabel({ children, className = "" }) {
  return (
    <div className={`flex items-center gap-3 mb-6 ${className}`}>
      <span className="w-8 h-[2px] bg-gold"></span>
      <span className="text-gold tracking-[0.15em] uppercase font-sans text-[0.8rem]">
        {children}
      </span>
    </div>
  );
}
