import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Navbar from "./components/Navbar";
import CarCard from "./components/CarCard";
import CarModal from "./components/CarModal";
import { cars } from "./data/cars";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const root = useRef(null);
  const [selectedCar, setSelectedCar] = useState(null);

  useGSAP(() => {
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro.from(".hero-kicker", { y: 18, opacity: 0, duration: .7 })
      .from(".hero-title-line", { yPercent: 115, duration: .9, stagger: .13 }, "-=.35")
      .from(".hero-lower", { opacity: 0, y: 20, duration: .7 }, "-=.4")
      .from(".hero-visual", { opacity: 0, x: 70, duration: 1.05 }, "-=.55")
      .from(".hero-visual img", { scale: 1.1, duration: 1.3, clearProps: "transform" }, "-=.9");

    gsap.utils.toArray(".section-reveal").forEach((el) => {
      gsap.from(el, {
        y: 48, opacity: 0, duration: .9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 86%", once: true }
      });
    });

    gsap.utils.toArray(".reveal-card").forEach((el, i) => {
      gsap.from(el, {
        y: 48, opacity: 0, duration: .8, delay: (i % 3) * .1, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });

      const image = el.querySelector("img");
      gsap.fromTo(image,
        { scale: 1.12, clipPath: "inset(7% 5% 7% 5%)" },
        {
          scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.out",
          clearProps: "transform,clipPath",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        }
      );
    });

    gsap.from(".philosophy-image", {
      clipPath: "inset(12% 12% 12% 12%)", scale: 1.08, duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: ".philosophy-image", start: "top 78%", once: true }
    });

    gsap.to(".hero-orbit", {
      rotate: 360, duration: 48, repeat: -1, ease: "none", transformOrigin: "50% 50%"
    });

    gsap.to(".hero-visual img", {
      yPercent: -5, ease: "none",
      scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 1 }
    });

    gsap.to(".craft-image", {
      yPercent: -10, ease: "none",
      scrollTrigger: { trigger: ".craft-section", start: "top bottom", end: "bottom top", scrub: 1 }
    });
  }, { scope: root });

  useEffect(() => {
    document.body.style.overflow = selectedCar ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedCar]);

  return (
    <div ref={root} className="overflow-hidden">
      <Navbar />
      <main id="top">
        <section className="hero-section">
          <div className="hero-grain" />
          <div className="hero-content page-pad">
            <p className="eyebrow hero-kicker"><span className="status-dot" /> AUTOMOTIVE, RECONSIDERED — EST. 2024</p>
            <div className="hero-heading-wrap">
              <h1 className="hero-title font-display">
                <span className="title-mask"><span className="hero-title-line">Beyond</span></span>
                <span className="title-mask"><span className="hero-title-line title-indent">the drive.</span></span>
              </h1>
            </div>
            <div className="hero-lower">
              <p className="hero-copy">A considered collection of exceptional automobiles.<br className="hidden sm:block"/> Designed to move you, in every sense.</p>
              <a href="#collection" className="round-link" aria-label="Explore collection"><ArrowDown size={18}/></a>
            </div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=90" alt="Sculpted silver luxury sports car" />
            <div className="hero-visual-shade" />
            <div className="hero-visual-caption"><span>01 — THE AURA GT</span><span>FORM FOLLOWS FEELING</span></div>
            <div className="hero-orbit"><span /></div>
          </div>
          <div className="hero-index page-pad"><span>01 / 12</span><span>SCROLL TO DISCOVER</span><span>EST. 2024</span></div>
        </section>

        <section id="collection" className="collection-section page-pad section-space">
          <div className="section-heading section-reveal">
            <div><p className="eyebrow">THE COLLECTION / 001—012</p><h2 className="display-heading">Made to be <em>felt.</em></h2></div>
            <p className="section-intro">Twelve distinct characters. One shared belief: the journey should be every bit as remarkable as the destination.</p>
          </div>
          <div className="cars-grid">
            {cars.map((car, i) => <CarCard key={car.name} car={car} index={i} onSelect={setSelectedCar}/>)}
          </div>
          <div className="collection-foot"><span className="eyebrow">12 CARS / AURA MOTOR COMPANY</span><a href="#contact" className="text-link">Find your AURA <ArrowUpRight size={15}/></a></div>
        </section>

        <section id="philosophy" className="philosophy-section page-pad section-space">
          <div className="philosophy-grid">
            <div className="philosophy-copy section-reveal">
              <p className="eyebrow">OUR PHILOSOPHY / 002</p>
              <h2 className="display-heading">Less, but<br/><em>meaningful.</em></h2>
              <p className="body-copy">We believe the most compelling design never asks for attention. It earns it. Every line, material and movement has a reason to exist.</p>
              <a href="#craft" className="text-link mt-8">The art of intention <ArrowUpRight size={15}/></a>
            </div>
            <div className="philosophy-image">
              <img src="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1400&q=85" alt="Minimal luxury car interior detail" loading="lazy"/>
              <span className="image-note">01 / DETAILS THAT MATTER</span>
            </div>
          </div>
        </section>

        <section id="craft" className="craft-section">
          <div className="craft-image"><img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2200&q=85" alt="Luxury performance car on the road" loading="lazy"/></div>
          <div className="craft-overlay"/>
          <div className="craft-content page-pad section-reveal">
            <p className="eyebrow text-white/70">THE AURA STANDARD / 003</p>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-[-.07em] leading-[.98] mt-6">Precision in<br/><em className="font-normal">every detail.</em></h2>
            <p className="text-white/70 max-w-sm mt-7 leading-7 text-sm">From the first sketch to the final stitch, our pursuit is simple: create something that feels considered from every angle.</p>
            <a href="#contact" className="light-button mt-9">Discover our approach <MoveUpRight size={16}/></a>
          </div>
          <div className="craft-caption"><span>CRAFTED WITH PURPOSE</span><span>DESIGNED TO ENDURE</span></div>
        </section>

        <section className="manifesto-section page-pad section-space">
          <p className="eyebrow section-reveal">A QUIETER KIND OF EXTRAORDINARY</p>
          <h2 className="manifesto section-reveal">The road is not just a place to go. <em>It's a feeling to find.</em></h2>
          <div className="manifesto-bottom"><span className="eyebrow">AURA — BEYOND THE DRIVE</span><span className="eyebrow">004 / THE EXPERIENCE</span></div>
        </section>

        <section id="contact" className="contact-section page-pad">
          <div className="contact-top">
            <div className="section-reveal"><p className="eyebrow text-white/60">YOUR NEXT CHAPTER / 005</p><h2 className="font-display text-5xl md:text-7xl tracking-[-.07em] mt-5">Meet your<br/><em className="font-normal">AURA.</em></h2></div>
            <div className="contact-side section-reveal"><p>Some things are better experienced than explained. Arrange a private viewing and discover the collection in person.</p><a href="mailto:hello@auramotors.example?subject=Private%20AURA%20Viewing" className="light-button mt-7">Enquire about a viewing <ArrowUpRight size={16}/></a></div>
          </div>
          <footer className="footer">
            <a href="#top" className="brand brand-light">AURA<span>®</span></a>
            <span className="footer-note">A STUDY IN MOVEMENT.</span>
            <div className="footer-links"><a href="#collection">Collection</a><a href="#philosophy">Philosophy</a><a href="mailto:hello@auramotors.example">Contact</a></div>
            <span className="copyright">© 2026 AURA MOTOR COMPANY</span>
          </footer>
        </section>
      </main>
      <CarModal car={selectedCar} onClose={() => setSelectedCar(null)} />
    </div>
  );
}
