// src/sections/ForWho.jsx

import SectionLabel from "../components/SectionLabel";

export default function ForWho() {
  return (
    <section id="dla-kogo" className="py-32 bg-navy">
      <div className="container-1200">

        <div className="reveal">
          <SectionLabel>Dla kogo</SectionLabel>
        </div>

        <h2
          className="
            reveal
            font-display font-medium
            text-cream-light
            text-[clamp(1.8rem,3.5vw,2.6rem)]
            leading-[1.2]
            mb-12
          "
        >
          To nie jest dla każdego.
        </h2>

        {/* LEFT — YES LIST */}
        <div className="reveal mb-16 max-w-[700px]">
          <h3
            className="
              font-display font-medium
              text-cream-light text-[1.4rem] leading-[1.3]
              mb-6
            "
          >
            Ta współpraca ma sens, jeśli:
          </h3>

          <ul className="space-y-4">
            {[
              "Masz minimum 4 lata doświadczenia i realne wyniki.",
              "Pracujesz w jednej organizacji od lat i czujesz stagnację.",
              "Wiesz, że Twoja obecna wycena rynkowa nie odzwierciedla Twojej wartości.",
              "Podejmujesz decyzje szybko, jeśli widzisz sens.",
              "Jesteś gotów zarządzać swoją karierą jak projektem biznesowym."
            ].map((item, i) => (
              <li
                key={i}
                className="
                  group relative flex items-start gap-3 p-3 rounded-md
                  transition-all duration-300 cursor-default
                  hover:bg-white/5 hover:translate-x-[4px]
                "
              >
                <span className="text-gold text-xl leading-none mt-[2px]">✓</span>

                <span
                  className="
                    font-sans font-light text-cream-dim
                    text-[1rem] leading-[1.85]
                    transition-colors duration-300
                    group-hover:text-cream-light
                  "
                >
                  {item}
                </span>

                {/* Left gold bar */}
                <span
                  className="
                    absolute left-0 top-0 h-full w-[2px]
                    bg-gold opacity-0 group-hover:opacity-100
                    transition-opacity duration-300
                  "
                />
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT — NO LIST (PANEL) */}
        <div
          className="
            reveal
            bg-navy-deep/40 border border-white/5 rounded-xl
            p-8 max-w-[700px]
          "
        >
          <h3
            className="
              font-display font-medium
              text-cream-light text-[1.4rem] leading-[1.3]
              mb-6
            "
          >
            Ta współpraca nie ma sensu, jeśli:
          </h3>

          <ul className="space-y-4">
            {[
              "Szukasz najtańszego CV.",
              "Chcesz jedynie „odświeżyć dokument”.",
              "Nie jesteś gotowy zmienić swojej pozycji rynkowej."
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 p-2"
              >
                <span className="text-cream-dim text-xl leading-none mt-[2px]">–</span>

                <span
                  className="
                    font-sans font-light text-cream-dim
                    text-[1rem] leading-[1.85]
                  "
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
