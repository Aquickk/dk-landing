// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import ButtonPrimary from "./ButtonPrimary";
import logo from "../assets/logonav.png"; // zmień na svg jeśli wolisz

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`
          fixed top-0 left-0 w-full z-50 transition-all duration-500
          ${scrolled ? "bg-navy-deep/90 backdrop-blur-xl border-b border-cream/10 py-3" : "py-5"}
        `}
      >
        <div className="w-full px-6 flex items-center justify-between">
          
          {/* LOGO */}
          <a href="#hero" className="flex items-center">
            <img
              src={logo}
              alt="DK Konsulting"
              className="h-[38px] transition-transform hover:scale-105 brightness-105"
            />
          </a>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-10">
            <a href="#dla-kogo" className="nav-link">DLA KOGO</a>
            <a href="#about" className="nav-link">O MNIE</a>
            <a href="#program" className="nav-link">PROGRAM</a>
            <a href="#faq" className="nav-link">FAQ</a>

            <ButtonPrimary href="#contact" variant="outline">
              ZAREZERWUJ KONSULTACJĘ
            </ButtonPrimary>
          </div>

          {/* MOBILE HAMBURGER */}
          <button
            className="md:hidden flex flex-col gap-1.5"
            onClick={() => setMenuOpen(true)}
          >
            <span className="w-7 h-[2px] bg-cream"></span>
            <span className="w-7 h-[2px] bg-cream"></span>
            <span className="w-7 h-[2px] bg-cream"></span>
          </button>
        </div>
      </nav>

      {/* MOBILE OVERLAY MENU */}
      {menuOpen && (
        <div className="
          fixed inset-0 bg-navy-deep/95 backdrop-blur-xl z-50
          flex flex-col items-center justify-center gap-10
          text-cream-light text-[1.6rem] font-display
        ">
          <button
            className="absolute top-8 right-8 text-cream text-3xl"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>

          <a href="#dla-kogo" onClick={() => setMenuOpen(false)}>Dla kogo</a>
          <a href="#program" onClick={() => setMenuOpen(false)}>Program</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>O mnie</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>

          <ButtonPrimary href="#contact" className="mt-4">
            Konsultacja
          </ButtonPrimary>
        </div>
      )}
    </>
  );
}
