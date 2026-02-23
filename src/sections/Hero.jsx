// src/sections/Hero.jsx

import ButtonPrimary from "../components/ButtonPrimary";
import SectionLabel from "../components/SectionLabel";
import heroImage from "../assets/hero-photo.png";

export default function Hero() {
  return (
    <section
      id="hero"
      className="
        relative 
        min-h-[100svh] md:min-h-screen
        flex flex-col md:flex-row
        justify-start md:items-center
        overflow-hidden
        pt-24 md:pt-0
      "
    >
      {/* Subtle Grid */}
      <div
        className="
          pointer-events-none absolute inset-0 opacity-[0.09]
          bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),
              linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)]
          bg-[size:60px_60px]
        "
      />

      {/* Film Grain */}
      <div
        className="
          pointer-events-none absolute inset-0 opacity-[0.08]
          bg-[url('/grain.svg')] bg-repeat
        "
      />

      <div className="relative w-full px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT SIDE — TEXT */}
        <div className="relative z-10">
          <SectionLabel>Strateg Kariery</SectionLabel>

          <h1
            className="
              font-display font-medium
              text-cream-light
              leading-[1.2]
              animate-fade-up
              max-w-3xl
              text-[clamp(2.2rem,4.5vw,3.4rem)]
            "
          >
            Twoja kariera to biznes.
            <br />
            Zacznij nią zarządzać <span className="text-gold">świadomie</span>.
          </h1>

          <p
            className="
              mt-6 font-sans font-light
              text-[1rem] leading-[1.85]
              text-cream-dim max-w-xl
              animate-fade-up animation-delay-200
            "
          >
            Pracuję z doświadczonymi specjalistami i managerami, którzy chcą
            zwiększyć swoją wartość rynkową i wejść do rozmów z silniejszej pozycji.
          </p>

          <p
            className="
              mt-4 font-sans font-light
              text-[0.9rem] leading-[1.6]
              text-cream opacity-80
              animate-fade-up animation-delay-300
            "
          >
            Minimum 4 lat doświadczenia. Maksymalnie 4 osoby miesięcznie.
          </p>

          <div className="mt-10 animate-fade-up animation-delay-400">
            <ButtonPrimary href="#contact">Umów konsultację</ButtonPrimary>
          </div>
        </div>

        {/* RIGHT SIDE — IMAGE */}
        <div
          className="
            relative 
            animate-fade-up animation-delay-300
            group flex justify-center
          "
        >
          {/* Glow tylko pod zdjęciem */}
          <div
            className="
              absolute bottom-0 left-1/2 -translate-x-1/2
              w-[420px] h-[420px] md:w-[520px] md:h-[520px]
              bg-[radial-gradient(circle,rgba(201,169,110,0.22),transparent_70%)]
              blur-[140px]
              opacity-60
              -z-10
            "
          />

          <img
            src={heroImage}
            alt="Ekspert DK Konsulting"
            className="
              absolute md:relative
              bottom-0 left-1/2 -translate-x-1/2
              md:bottom-auto md:left-auto md:translate-x-0
              w-[320px] md:w-full md:max-w-[520px]
              opacity-[0.05]
              object-contain
              mix-blend-screen
              pointer-events-none
              select-none
              transform transition-transform duration-[1200ms]
              group-hover:scale-[1.06]
            "
          />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">

        <span
          className="
            text-cream-dim text-xs tracking-[0.15em] uppercase mb-3
            animate-scroll-text-sync
          "
        >
          Scroll
        </span>

        <div className="relative w-[2px] h-14 overflow-hidden">
          <div
            className="
              absolute bottom-0 left-0 w-full
              bg-gradient-to-t from-gold via-gold/40 to-transparent
              animate-scroll-line-sync
            "
          />
        </div>
      </div>
    </section>
  );
}
