import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Pillars from "./components/Pillars";
import Schedule from "./components/Schedule";
import ProgramCards from "./components/ProgramCards";
import Slider from "./components/Slider";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // speed animasi
      easing: "ease-out-cubic", // animasi lembut
      once: false, // animasi berulang ketika discroll
    });
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen scroll-smooth">
      <Navbar />

      <section id="hero" data-aos="fade-up">
        <Hero />
      </section>

      <section id="pillars" data-aos="slide-up">
        <Pillars />
      </section>

      <section id="program" data-aos="fade-right">
        <Schedule />
      </section>

      <section id="projects" data-aos="zoom-in">
        <ProgramCards />
      </section>

      <section id="gallery" data-aos="fade-left">
        <Slider />
      </section>

      <section id="testimonials" data-aos="flip-up">
        <Testimonials />
      </section>

      <section id="contact" data-aos="fade-up">
        <Footer />
      </section>
    </div>
  );
}
