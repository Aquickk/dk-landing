// src/sections/Availability.jsx

import SectionLabel from "../components/SectionLabel";

export default function Availability() {
  return (
    <section id="availability" className="py-32 bg-navy-deep">
      <div className="container-1200">

        {/* Label */}
        <div className="reveal">
          <SectionLabel>Dostępność</SectionLabel>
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
            mb-10
          "
        >
          Pracuję maksymalnie z 4 osobami miesięcznie.
        </h2>

        {/* TEXT BLOCK */}
        <div className="reveal max-w-[800px] space-y-6">

          <p className="text-cream-dim text-[1.1rem] leading-[1.75]">
            Program wymaga zaangażowania i czasu. Dlatego przyjmuję ograniczoną liczbę klientów.
          </p>

          <p className="text-cream-light text-[1.1rem] leading-[1.75] font-medium">
            Rezerwacja miejsca wymaga decyzji w ciągu 48h od konsultacji.
          </p>

        </div>

      </div>
    </section>
  );
}
