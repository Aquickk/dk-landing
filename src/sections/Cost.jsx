// src/sections/Cost.jsx

import SectionLabel from "../components/SectionLabel";

export default function Cost() {
  return (
    <section id="koszt" className="py-32 bg-navy-deep">
      <div className="container-1200">

        {/* Label */}
        <div className="reveal">
          <SectionLabel>Perspektywa</SectionLabel>
        </div>

        {/* Heading */}
        <h2
          className="
            reveal
            font-display font-medium
            text-cream-light
            text-[clamp(1.8rem,3.5vw,2.6rem)]
            leading-[1.2]
            max-w-[800px]
            mb-12
          "
        >
          Ile kosztuje brak strategii zmiany pracy?
        </h2>

        {/* Content Box */}
        <div
          className="
            reveal
            bg-navy-deep/40
             max-w-[700px]
          "
        >
          <p className="font-sans text-cream-dim text-[1.1rem] leading-[1.85] mb-6">
            Załóżmy, że zarabiasz{" "}
            <span className="text-gold font-medium">9 000 zł </span>netto.<br />
            Realnie mógłbyś zarabiać{" "}
            <span className="text-gold font-medium">11 000–12 000 zł</span>.
          </p>

          <p className="font-sans text-cream-dim text-[1.1rem] leading-[1.85] mb-6">
            Każdy miesiąc zwlekania to strata
            <span className="text-gold font-medium"> 2 000–3 000 zł</span>.
          </p>

          <p className="font-sans text-cream-light text-[1.2rem] leading-[1.85] font-medium">
            W skali roku: <span className="text-gold">24 000–36 000 zł</span>.
          </p>

          {/* Highlighted final statement */}
          <div
            className="
              reveal
              mt-10 p-6
              bg-navy-light/40
              border-l-4 border-gold
            "
          >
            <p className="font-display text-cream-light text-[1.4rem] leading-[1.3]">
              Najdroższa decyzja to brak decyzji.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
