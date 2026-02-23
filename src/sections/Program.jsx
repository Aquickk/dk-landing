// src/sections/Program.jsx

import SectionLabel from "../components/SectionLabel";

export default function Program() {
  return (
    <section id="program" className="py-32 bg-navy-deep">
      <div className="container-1200">

        {/* Label */}
        <div className="reveal">
          <SectionLabel>Program</SectionLabel>
        </div>

        {/* Heading */}
        <h2
          className="
            reveal
            font-display font-medium
            text-cream-light
            text-[clamp(1.8rem,3.5vw,2.6rem)]
            leading-[1.2]
            mb-4
          "
        >
          Program STRATEGIA<br />
          3–4 tygodnie intensywnej pracy
        </h2>

        {/* Description */}
        <p className="reveal text-cream-light text-[1.15rem] font-medium mb-16" >
          To nie jest poprawa CV. To proces repozycjonowania Twojej wartości na rynku.
        </p>

        {/* PROGRAM STEPS */}
        <div className="space-y-16 max-w-[1200px]">

          {/* STEP 1 */}
          <div className="reveal relative pb-12 border-b border-white/10">
            {/* Ghost number */}
            <p className="
              absolute -left-20 top-0
              text-[3.5rem] font-display font-medium
              text-cream/10 leading-none
            ">
              01
            </p>

            <h3 className="text-cream-light font-display text-[1.4rem] mb-3">
              Audyt pozycji rynkowej (90 min)
            </h3>

            <ul className="text-cream-dim text-[1rem] leading-[1.7] space-y-1">
              <li>• Twoje realne wyniki i wpływ biznesowy</li>
              <li>• Docelowe stanowiska i widełki</li>
              <li>• Ustalamy kierunek</li>
            </ul>
          </div>

          {/* STEP 2 */}
          <div className="reveal relative pb-12 border-b border-white/10">
            <p className="
              absolute -left-20 top-0
              text-[3.5rem] font-display font-medium
              text-cream/10 leading-none
            ">
              02
            </p>

            <h3 className="text-cream-light font-display text-[1.4rem] mb-3">
              Repozycjonowanie komunikacji (7–10 dni)
            </h3>

            <ul className="text-cream-dim text-[1rem] leading-[1.7] space-y-1">
              <li>• CV oparte na liczbach i efektach</li>
              <li>• LinkedIn, który przyciąga rekruterów</li>
              <li>• Spójna narracja pod konkretne role</li>
            </ul>
          </div>

          {/* STEP 3 */}
          <div className="reveal relative pb-12 border-b border-white/10">
            <p className="
              absolute -left-20 top-0
              text-[3.5rem] font-display font-medium
              text-cream/10 leading-none
            ">
              03
            </p>

            <h3 className="text-cream-light font-display text-[1.4rem] mb-3">
              Trening rozmowy rekrutacyjnej
            </h3>

            <p className="text-cream-dim text-[1rem] leading-[1.7]">
              2 sesje praktyczne. Symulujemy trudne pytania.  
              Pracujemy nad pewnością i strukturą wypowiedzi.
            </p>
          </div>

          {/* STEP 4 */}
          <div className="reveal relative pb-12 border-b border-white/10">
            <p className="
              absolute -left-20 top-0
              text-[3.5rem] font-display font-medium
              text-cream/10 leading-none
            ">
              04
            </p>

            <h3 className="text-cream-light font-display text-[1.4rem] mb-3">
              Strategia negocjacyjna
            </h3>

            <p className="text-cream-dim text-[1rem] leading-[1.7]">
              Przygotowanie do rozmowy o wynagrodzeniu.  
              Ustalamy minimalną akceptowalną ofertę i scenariusze rozmowy.
            </p>
          </div>

          {/* STEP 5 */}
          <div className="reveal relative">
            <p className="
              absolute -left-20 top-0
              text-[3.5rem] font-display font-medium
              text-cream/10 leading-none
            ">
              05
            </p>

            <h3 className="text-cream-light font-display text-[1.4rem] mb-3">
              Plan działań na 90 dni
            </h3>

            <p className="text-cream-dim text-[1rem] leading-[1.7]">
              Dostajesz konkretną mapę kolejnych kroków.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
