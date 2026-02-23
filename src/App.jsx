import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import ForWho from "./sections/ForWho";
import Cost from "./sections/Cost";
import About from "./sections/About";
import Program from "./sections/Program";
import Fit from "./sections/fit";
import Offer from "./sections/Offer";
import Availability from "./sections/availability";
import Faq from "./sections/FAQ";
import Cta from "./sections/CTA";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-up");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="bg-navy-deep text-cream min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <ForWho />
      <Cost />
      <About />
      <Program />
      <Fit />
      <Offer />
      <Availability />
      <Faq />
      <Cta />
      <Contact />
      <Footer />
    </div>
  );
}
