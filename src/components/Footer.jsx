// src/sections/Footer.jsx

import dkLogo from "../assets/logonav.png";

export default function Footer() {
  return (
    <footer className="py-12 px-6 bg-navy-deep border-t border-white/5">
      <div className="flex items-center justify-between">

        {/* LOGO */}
        <img
          src={dkLogo}
          alt="DK Logo"
          className="w-[60px] opacity-80"
        />

        {/* COPYRIGHT */}
        <p className="text-cream-dim text-[0.95rem]">
          © 2026 Dawid Kałdus Consulting. Wszystkie prawa zastrzeżone.
        </p>

      </div>
    </footer>
  );
}
