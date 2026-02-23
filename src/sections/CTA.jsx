// src/sections/Cta.jsx

import SectionLabel from "../components/SectionLabel";
import dkLogo from "../assets/dk-logo.png";

export default function Cta() {
  return (
    <section id="cta" className="relative py-40 bg-navy-deep overflow-hidden">
      
      {/* WATERMARK */}
      <img
        src={dkLogo}
        alt=""
        className="
          absolute inset-0 m-auto
          w-[300px] md:w-[400px]
          opacity-[0.06]
          pointer-events-none
          select-none
        "
      />

      <div className="container-1200 relative z-10">

        {/* Label */}
        <div className="reveal flex justify-center">
          <SectionLabel>Decyzja</SectionLabel>
        </div>

        {/* Heading */}
        <h2
          className="
            reveal text-center
            font-display font-medium
            text-cream-light
            text-[clamp(1.8rem,3.5vw,2.6rem)]
            leading-[1.2]
            max-w-[900px]
            mx-auto
            mb-10
          "
        >
          Albo zarządzasz swoją wartością <span className="text-gold">świadomie</span>,  
          albo pozwalasz, żeby rynek wyceniał Cię przypadkowo.
        </h2>

        {/* Description */}
        <p className="reveal text-center text-cream-dim text-[1rem] leading-[1.8] max-w-[700px] mx-auto mb-12">
          Jeśli czujesz, że stać Cię na więcej — porozmawiajmy. <br /><br />
          Bezpłatna konsultacja trwa 20 minut. Konkretnie, bez presji, bez sprzedaży na siłę.  
          Jeśli nie będzie to miało sensu — powiem to wprost.
        </p>

        {/* CTA BUTTON */}
        <div className="reveal flex justify-center ">
          <a
            href="#contact"
            className="
              inline-block
              bg-gold text-navy font-sans font-light
              px-10 py-4 
              text-[1.1rem]
              transition-all duration-300
              hover:bg-cream-light hover:shadow-[0_0_20px_rgba(255,215,0,0.25)]
            "
          >
            ZAREZERWUJ KONSULTACJĘ →
          </a>
        </div>

      </div>
    </section>
  );
}
