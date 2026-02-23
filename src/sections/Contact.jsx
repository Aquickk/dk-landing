// src/sections/Contact.jsx

import SectionLabel from "../components/SectionLabel";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-navy">
      <div className="container-1200">

        {/* Label */}
        <div className="reveal">
          <SectionLabel>Kontakt</SectionLabel>
        </div>

        {/* Heading */}
        <h2
          className="
            reveal
            font-display font-medium
            text-cream-light
            text-[clamp(1.8rem,3.5vw,2.4rem)]
            leading-[1.2]
            mb-10
          "
        >
          Zarezerwuj konsultację.
        </h2>

        {/* SUBTEXT */}


        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-14">

          {/* LEFT SIDE — CONTACT INFO */}
          <div className="reveal space-y-4">
            <p className="reveal text-cream-dim text-[1.15rem] leading-[1.8] max-w-[600px] mb-12">
                20 minut, które mogą zmienić Twój rynek.
                <br />
                Opowiedz w kilku zdaniach, na jakim etapie jesteś i czego szukasz.
                Odezwę się w ciągu 24h.
            </p>
            <div>
              <p className="text-cream-light font-medium text-[1.1rem] mb-1">Telefon</p>
              <p className="text-cream-dim text-[1.05rem]">+48 XXX XXX XXX</p>
            </div>
            
            <div>
              <p className="text-cream-light font-medium text-[1.1rem] mb-1">E-mail</p>
              <p className="text-cream-dim text-[1.05rem]">kontakt@dk-kariera.pl</p>
            </div>

          </div>

          {/* RIGHT SIDE — FORM */}
          <form className="reveal space-y-5">

            <div>
              <label className="block text-cream-light mb-2">Imię i nazwisko</label>
              <input
                type="text"
                className="w-full bg-navy-light border border-white/10 text-cream-light px-4 py-3 focus:outline-none focus:border-gold transition"
              />
            </div>

            <div>
              <label className="block text-cream-light mb-2">Adres e-mail</label>
              <input
                type="email"
                className="w-full bg-navy-light border border-white/10 text-cream-light px-4 py-3 focus:outline-none focus:border-gold transition"
              />
            </div>

            <div>
              <label className="block text-cream-light mb-2">Numer telefonu (opcjonalnie)</label>
              <input
                type="text"
                className="w-full bg-navy-light border border-white/10 text-cream-light px-4 py-3 focus:outline-none focus:border-gold transition"
              />
            </div>

            <div>
              <label className="block text-cream-light mb-2">
                Twoja sytuacja w kilku zdaniach
              </label>
              <textarea
                rows="5"
                className="w-full bg-navy-light border border-white/10 text-cream-light px-4 py-3 focus:outline-none focus:border-gold transition"
                placeholder="Twoja sytuacja w kilku zdaniach - Ile lat doświadczenia, czego szukasz..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="
                bg-gold text-navy font-sans font-light
                px-10 py-4
                text-[1.1rem]
                transition-all duration-300
                hover:bg-cream-light hover:shadow-[0_0_20px_rgba(255,215,0,0.25)]
              "
            >
              WYŚLIJ WIADOMOŚĆ →
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}
