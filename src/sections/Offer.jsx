// src/sections/Offer.jsx

import SectionLabel from "../components/SectionLabel";

export default function Offer() {
  return (
    <section id="offer" className="py-32 bg-navy text-center">
      <div className="container-1200">

        {/* Label */}
        <div className="reveal flex justify-center">
            <SectionLabel>Pakiety</SectionLabel>
        </div>


        {/* Heading */}
        <h2
          className="
            reveal
            font-display font-medium
            text-cream-light
            text-[clamp(1.8rem,3.5vw,2.4rem)]
            leading-[1.2]
            mb-16
          "
        >
          Wybierz poziom wsparcia
        </h2>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* START */}
          <div className="
            reveal border border-white/10  p-8 flex flex-col
            transition-all duration-300
            hover:border-gold hover:shadow-[0_0_20px_rgba(255,215,0,0.15)]
          ">
            <p className="text-cream-dim text-sm mb-2">DOBRA BAZA</p>

            <h3 className="font-display text-cream-light text-[1.8rem] mb-2">
              Start
            </h3>

            <p className="text-gold font-display text-[2rem] mb-4">890 PLN</p>

            <p className="text-cream-dim text-[1rem] leading-[1.7] mb-6">
              Dobra baza dokumentów i optymalizacji.  
              Bez treningu rozmów i strategii negocjacji.
            </p>

            <p className="text-cream-light font-medium mb-3">CO OBEJMUJE:</p>

            <ul className="text-cream-dim text-[0.95rem] leading-[1.7] space-y-1">
              <li>→ Profesjonalne CV (PL lub ENG)</li>
              <li>→ Optymalizacja profilu LinkedIn</li>
              <li>→ Spójna narracja dopasowana do celu</li>
              <li>→ Dokumenty gotowe do wysyłki</li>
            </ul>
          </div>

          {/* PRO — RECOMMENDED */}
          <div className="
            reveal border border-gold p-8 flex flex-col relative
            transition-all duration-300
            hover:shadow-[0_0_20px_rgba(255,215,0,0.15)]
          ">

            {/* Badge */}
            <div className="
              absolute -top-3 right-4
              bg-gold text-navy text-xs font-bold
              px-3 py-1 rounded-full shadow-md
            ">
              REKOMENDOWANY
            </div>

            <p className="text-cream-dim text-sm mb-2 mt-4">PEŁNE PRZYGOTOWANIE</p>

            <h3 className="font-display text-cream-light text-[1.8rem] mb-2">
              Pro
            </h3>

            <p className="text-gold font-display text-[2rem] mb-4">1490 PLN</p>

            <p className="text-cream-dim text-[1rem] leading-[1.7] mb-6">
              Pełne przygotowanie + nauka zarządzania procesem.
            </p>

            <p className="text-cream-light font-medium mb-3">
              Zawiera wszystko z pakietu Start +
            </p>

            <ul className="text-cream-dim text-[0.95rem] leading-[1.7] space-y-1">
              <li>→ Indywidualna lekcja (1:1)</li>
              <li>→ Nauka dopasowywania CV pod oferty</li>
              <li>→ Instrukcja pracy z LinkedIn</li>
              <li>→ Checklist działań po publikacji</li>
            </ul>
          </div>

          {/* STRATEGIA */}
          <div className="
            reveal border border-white/10  p-8 flex flex-col
            transition-all duration-300
            hover:border-gold hover:shadow-[0_0_20px_rgba(255,215,0,0.15)]
          ">
            <p className="text-cream-dim text-sm mb-2">KOMPLEKSOWO</p>

            <h3 className="font-display text-cream-light text-[1.8rem] mb-2">
              Strategia
            </h3>

            <p className="text-gold font-display text-[2rem] mb-4">2190 PLN</p>

            <p className="text-cream-dim text-[1rem] leading-[1.7] mb-6">
              Dla osób, które chcą zwiększyć swoją wartość rynkową o 20–30%.  
              Kompleksowe repozycjonowanie + negocjacje + plan 90 dni.
            </p>

            <p className="text-cream-light font-medium mb-3">
              Zawiera wszystko z pakietu Pro +
            </p>

            <ul className="text-cream-dim text-[0.95rem] leading-[1.7] space-y-1 mb-4">
              <li>→ Szkolenie z rozmowy rekrutacyjnej</li>
              <li>→ Symulacja trudnych pytań</li>
              <li>→ Strategia negocjacji wynagrodzenia</li>
              <li>→ Personalna mapa działań na 90 dni</li>
            </ul>

            <p className="text-cream-dim/70 text-[0.9rem] leading-[1.6]">
              Rekomendowany dla osób z 5–10+ lat doświadczenia,  
              które celują w wyższe wynagrodzenie.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
