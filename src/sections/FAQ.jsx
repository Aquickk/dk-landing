// src/sections/Faq.jsx

import SectionLabel from "../components/SectionLabel";

export default function Faq() {
  return (
    <section id="faq" className="py-32 bg-navy">
      <div className="container-1200">

        {/* Label */}
        <div className="reveal">
          <SectionLabel>FAQ</SectionLabel>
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
          Częste pytania
        </h2>

        {/* FAQ LIST */}
        <div className="max-w-[800px] space-y-16">

          {/* ITEM */}
          <div className="reveal border-b border-white/10 pb-8">
            <h3 className="text-cream-light font-display text-[1.3rem] mb-3">
              Czy to gwarantuje pracę?
            </h3>
            <p className="text-cream-dim text-[1rem] leading-[1.7]">
              Nie. Gwarantuję profesjonalne przygotowanie i realne zwiększenie Twojej przewagi rynkowej.  
              Decyzja zawsze należy do pracodawcy. Twoje przygotowanie – do Ciebie.
            </p>
          </div>

          <div className="reveal border-b border-white/10 pb-8">
            <h3 className="text-cream-light font-display text-[1.3rem] mb-3">
              Dla kogo jest ten program?
            </h3>
            <p className="text-cream-dim text-[1rem] leading-[1.7]">
              Pracuję głównie z doświadczonymi specjalistami i managerami, którzy mają kiluletnie doświadczenie, dowożą wyniki, czują, że stać ich na więcej i chcą świadomie zarządzać swoją wartością rynkową.
              <br /><br />
              Jeśli jesteś na początku drogi zawodowej – to prawdopodobnie nie jest odpowiedni moment.
            </p>
          </div>

          <div className="reveal border-b border-white/10 pb-8">
            <h3 className="text-cream-light font-display text-[1.3rem] mb-3">
              Ile trwa współpraca?
            </h3>
            <p className="text-cream-dim text-[1rem] leading-[1.7]">
              Program STRATEGIA trwa 3–4 tygodnie intensywnej pracy.  
              Start następuje w ciągu 7 dni od rezerwacji miejsca.  
              Pracuję maksymalnie z 4 osobami miesięcznie.
            </p>
          </div>

          <div className="reveal border-b border-white/10 pb-8">
            <h3 className="text-cream-light font-display text-[1.3rem] mb-3">
              Czy można negocjować cenę?
            </h3>
            <p className="text-cream-dim text-[1rem] leading-[1.7]">
              Nie negocjuję ceny. W razie potrzeby możemy dopasować zakres współpracy do Twojej sytuacji.
            </p>
          </div>

          <div className="reveal border-b border-white/10 pb-8">
            <h3 className="text-cream-light font-display text-[1.3rem] mb-3">
              Skąd mam wiedzieć, czy to dla mnie?
            </h3>
            <p className="text-cream-dim text-[1rem] leading-[1.7]">
              Dlatego oferuję bezpłatną konsultację. W 20 minut jasno określam:  
              czy w Twojej sytuacji ma to sens, który poziom wsparcia będzie adekwatny i czy realnie możesz zwiększyć swoją wartość rynkową.
              <br /><br />
              Jeśli uznam, że nie potrzebujesz pełnego programu – powiem to wprost.
            </p>
          </div>

          <div className="reveal border-b border-white/10 pb-8">
            <h3 className="text-cream-light font-display text-[1.3rem] mb-3">
              Muszę się zastanowić.
            </h3>
            <p className="text-cream-dim text-[1rem] leading-[1.7]">
              Rozumiem. Rezerwacja miejsca jest możliwa przez 48 godzin od konsultacji.  
              Po tym czasie termin wraca do puli dostępnych miejsc.
            </p>
          </div>

          <div className="reveal border-b border-white/10 pb-8">
            <h3 className="text-cream-light font-display text-[1.3rem] mb-3">
              Czy to działa w każdej branży?
            </h3>
            <p className="text-cream-dim text-[1rem] leading-[1.7]">
              Tak – pracuję z osobami z różnych branż, ponieważ fundament jest ten sam:  
              wartość biznesowa musi być czytelnie zakomunikowana.
            </p>
          </div>

          <div className="reveal">
            <h3 className="text-cream-light font-display text-[1.3rem] mb-3">
              Co jeśli już mam dobre CV?
            </h3>
            <p className="text-cream-dim text-[1rem] leading-[1.7]">
              Dobre CV to nie zawsze skuteczne CV.  
              Podczas konsultacji ocenię, czy ten problem leży w dokumentach, narracji, czy w sposobie przedstawiania rezultatów.  
              Nie poprawiam dokumentów „dla zasady”. Buduję przewagę.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
