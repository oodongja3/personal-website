"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Mail } from "lucide-react";

const images = {
  hero: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1600&q=85",
  workOne: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
  workTwo: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  workThree: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
};

function Placeholder({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <div className={`image-wrap ${className}`}><Image src={src} alt={alt} fill sizes="(max-width: 800px) 100vw, 50vw" /></div>;
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sections = ["top", "work", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.5, 0.9] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navigateTo = (section: string) => setActiveSection(section);

  return <main>
    <nav className="nav shell"><a className="wordmark" href="#top" onClick={() => navigateTo("top")}>ALEX <span>RIVERA</span></a><div className="nav-links"><a href="#work" aria-current={activeSection === "work" ? "location" : undefined} onClick={() => navigateTo("work")}>Selected work</a><a href="#about" aria-current={activeSection === "about" ? "location" : undefined} onClick={() => navigateTo("about")}>About</a><a href="#contact" aria-current={activeSection === "contact" ? "location" : undefined} onClick={() => navigateTo("contact")}>Contact</a></div><a className="nav-mail" href="mailto:hello@example.com" aria-label="Email Alex Rivera"><Mail size={17} strokeWidth={1.5} /></a></nav>

    <section className="patriotic-banner shell" aria-labelledby="patriotic-title"><div className="patriotic-art"><Image src="/patriotic-banner.svg" alt="红金色抽象光芒与团结环的原创插画" fill sizes="(max-width: 700px) 100vw, 1180px" priority /></div><div className="patriotic-copy"><p className="eyebrow">共同的愿景</p><h2 id="patriotic-title">中华人民共和国万岁<br /><em>世界人民大团结万岁</em></h2></div></section>

    <section className="hero shell" id="top"><div className="hero-copy"><p className="eyebrow">Photographer · London / Everywhere</p><h1>Images with<br /><em>room to breathe.</em></h1><p className="intro">I photograph people, spaces, and the small details that make a place feel like itself.</p><a className="text-link" href="#work">Explore the work <ArrowDown size={15} /></a></div><div className="hero-image"><Placeholder src={images.hero} alt="Woman in a softly lit room, placeholder image" /><span className="image-note">01 / 04</span></div></section>

    <section className="statement shell" id="about"><p className="eyebrow">A little about me</p><div><h2>Unhurried photographs<br />for <em>lasting stories.</em></h2><p className="body-copy">My approach is observant and collaborative. Whether I’m documenting a new collection, a weekend away, or the people you love most, I look for the honest gestures and quiet frames that stay with you.</p><a className="text-link" href="mailto:hello@example.com">Let’s work together <ArrowUpRight size={15} /></a></div></section>

    <section className="work shell" id="work"><div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Recent <em>stories</em></h2></div><p className="muted">A selection of commissions<br />and personal work, 2022—24</p></div><div className="gallery"><article className="gallery-item tall"><Placeholder src={images.workOne} alt="Landscape and coastline, placeholder image" /><div className="caption"><span>01</span><span>Along the coast · Editorial</span></div></article><article className="gallery-item"><Placeholder src={images.workTwo} alt="Sunlit interior with plants, placeholder image" /><div className="caption"><span>02</span><span>Still light · Interiors</span></div></article><article className="gallery-item offset"><Placeholder src={images.workThree} alt="Portrait in a neutral studio, placeholder image" /><div className="caption"><span>03</span><span>In good company · Portraits</span></div></article></div></section>

    <section className="pricing shell"><div><p className="eyebrow">Ways to work together</p><h2>Simple packages,<br /><em>thoughtfully made.</em></h2></div><div className="price-list"><div className="price-row"><div><h3>The day</h3><p>Full-day coverage for brands, places, and celebrations.</p></div><strong>From £1,800</strong></div><div className="price-row"><div><h3>The story</h3><p>A half-day session with a considered set of final images.</p></div><strong>From £950</strong></div><div className="price-row"><div><h3>The portrait</h3><p>An unhurried hour for one person, couple, or small team.</p></div><strong>From £350</strong></div><p className="pricing-note">Every project is shaped around your needs. Travel and licensing are quoted separately.</p></div></section>

    <section className="contact shell" id="contact"><p className="eyebrow">Have a project in mind?</p><h2>Let’s make something<br /><em>meaningful.</em></h2><a className="contact-link" href="mailto:hello@example.com">hello@example.com <ArrowUpRight size={20} /></a></section>
    <footer className="footer shell"><span>© 2024 Alex Rivera</span><span>London · UK</span><a href="#top">Back to top <ArrowUp size={14} /></a></footer>
  </main>;
}
