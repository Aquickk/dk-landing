// src/sections/About.jsx

import SectionLabel from "../components/SectionLabel";
import aboutImage from "../assets/about.jpg"; // ← Twoje zdjęcie

export default function About() {
  return (
    <section id="about" className="py-32 bg-navy">
      <div className="container-1200">

        {/* Label */}
        <div className="reveal">
          <SectionLabel>Dlaczego ja</SectionLabel>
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
            mb-16
          "
        >
          Nie jestem teoretykiem rynku.
          <br />Jestem jego aktywnym uczestnikiem.
        </h2>

        {/* MAIN CONTENT — IMAGE LEFT + TEXT RIGHT */}
        <div className="grid md:grid-cols-2 gap-20 items-start mx-auto">

          {/* LEFT — IMAGE WITH GRADIENT MASK */}
          <div className="reveal flex justify-center">
            <img
              src={aboutImage}
              alt="Ekspert kariery"
              className="
                w-full max-w-[420px]
                rounded-xl object-cover
                shadow-xl shadow-black/40
                mask-fade
              "
            />
          </div>

          {/* RIGHT — TEXT */}
          <div className="reveal ">
            <p className="font-sans text-cream-dim text-[1.05rem] leading-[1.85] mb-6">
              Na co dzień pracuję w sprzedaży rozwiązań IT — w środowisku, gdzie wyniki,
              negocjacje i wartość mają realne przełożenie na pieniądze.
            </p>

            <p className="font-sans text-cream-dim text-[1.05rem] leading-[1.85] mb-6">
              Regularnie biorę udział w rekrutacjach i przechodzę je skutecznie.
              Znam rynek z perspektywy kandydata, nie obserwatora.
            </p>

            <p className="font-sans text-cream-dim text-[1.05rem] leading-[1.85] mb-8">
              Wiem:
              <br />— jakie pytania padają naprawdę,
              <br />— jak firmy filtrują CV,
              <br />— jak wygląda realna rozmowa o wynagrodzeniu,
              <br />— gdzie kandydaci tracą przewagę.
            </p>
          </div>

        </div>

        {/* STATS — PREMIUM GRID WITH INNER BORDERS */}
        <div
          className="
            reveal
            grid grid-cols-2 md:grid-cols-4
            max-w-[1000px] mx-auto mt-20
            border-t border-b border-cream/10
          "
        >
          {/* ITEM 1 */}
          <div className="px-6 py-8 md:border-r md:border-cream/10">
            <p className="text-gold font-display text-[2.2rem] font-medium leading-none mb-2">
              350+
            </p>
            <p className="text-cream-dim text-[0.82rem] font-light">
              przygotowanych CV
            </p>
          </div>

          {/* ITEM 2 */}
          <div className="px-6 py-8 md:border-r md:border-cream/10">
            <p className="text-gold font-display text-[2.2rem] font-medium leading-none mb-2">
              260+
            </p>
            <p className="text-cream-dim text-[0.82rem] font-light">
              zoptymalizowanych profili LinkedIn
            </p>
          </div>

          {/* ITEM 3 */}
          <div className="px-6 py-8 md:border-r md:border-cream/10">
            <p className="text-gold font-display text-[2.2rem] font-medium leading-none mb-2">
              150+
            </p>
            <p className="text-cream-dim text-[0.82rem] font-light">
              szkoleń i konsultacji
            </p>
          </div>

          {/* ITEM 4 */}
          <div className="px-6 py-8">
            <p className="text-gold font-display text-[2.2rem] font-medium leading-none mb-2">
              2 na 3
            </p>
            <p className="text-cream-dim text-[0.82rem] font-light">
              klientów rozpoczyna rozmowy rekrutacyjne
            </p>
            <p className="text-cream-dim/50 text-[0.7rem] font-light mt-1">
              w ciągu 30 dni
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
