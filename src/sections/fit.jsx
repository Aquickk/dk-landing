// src/sections/Fit.jsx

import SectionLabel from "../components/SectionLabel";

export default function Fit() {
  return (
    <section id="fit" className="py-32 bg-navy-deep">
      <div className="container-1200">

        {/* Label */}
        <div className="reveal">
          <SectionLabel>Dopasowanie</SectionLabel>
        </div>

        {/* Heading */}
        <h2
          className="
            reveal
            font-display font-medium
            text-cream-light
            text-[clamp(1.8rem,3.5vw,2.4rem)]
            leading-[1.2]
            max-w-[800px]
            mb-6
          "
        >
          Nie każdy potrzebuje pełnego programu.
        </h2>

        {/* Description */}
        <p className="reveal text-cream-dim text-[1.1rem] leading-[1.7] mb-12">
          Zakres współpracy zależy od Twojej sytuacji:
        </p>

        {/* OPTIONS */}
        <div className="reveal space-y-6 text-[1.1rem] text-cream-light">

          <p className="font-sans leading-[1.7]">
            – jeśli potrzebujesz tylko uporządkowania dokumentów →{" "}
            <span className="text-gold font-medium">START</span>
          </p>

          <p className="font-sans leading-[1.7]">
            – jeśli chcesz zrozumieć mechanikę rynku →{" "}
            <span className="text-gold font-medium">PRO</span>
          </p>

          <p className="font-sans leading-[1.7]">
            – jeśli celujesz w realny wzrost wynagrodzenia →{" "}
            <span className="text-gold font-medium">STRATEGIA</span>
          </p>

        </div>

      </div>
    </section>
  );
}
