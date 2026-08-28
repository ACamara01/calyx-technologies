import { useState, type MouseEvent } from "react";
import hero1 from "./assets/hero1.png";
// import React, { useState } from "react";
import "./App.css";

const SERVICES = [
  {
    title: "Website Builds",
    copy: "Clean, fast, professional websites for small businesses that need to look great online.",
    icon: "M4 5h16v14H4z M4 9h16 M9 5v18",
  },
  {
    title: "AI Logo Design",
    copy: "Distinctive, AI-assisted logo design refined into a mark that truly represents your brand.",
    icon: "M12 3l3 6 6 1-4.5 4.5 1 6L12 17l-5.5 3.5 1-6L3 10l6-1z",
  },
  {
    title: "CV Design",
    copy: "Professionally designed, friendly CVs that help you stand out and get noticed.",
    icon: "M6 3h9l5 5v13H6z M15 3v5h5 M9 12h6 M9 16h6",
  },
  {
    title: "Job Application Consulting",
    copy: "Application strategy, tailored cover letters, and interview prep to help you land the role.",
    icon: "M9 11l3 3L22 4 M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
  },
];

const TESTIMONIALS = [
  {
    name: "John Mendy",
    role: "Small Business Owner",
    quote:
      "Calyx built our website fast and it looked exactly how we imagined. Great communication throughout.",
  },
  {
    name: "Fatou Camara",
    role: "Job Seeker",
    quote:
      "My CV redesign made a real difference — I started getting callbacks within a week.",
  },
  {
    name: "Binta Jammeh",
    role: "Startup Founder",
    quote:
      "The AI logo design was fast and the final result felt genuinely custom to our brand.",
  },
  {
    name: "Lamin Ceesay",
    role: "Job Seeker",
    quote:
      "The application consulting helped me completely rethink my cover letters. Landed the role a month later.",
  },
];

export default function App() {
  const [open, setOpen] = useState(false);

  // const scrollTo = (id: string) => (e: React.MouseEvent) => {
  const scrollTo = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site">
      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#top" className="brand" onClick={scrollTo("top")}>
            <img
              src="/apple-touch-icon.png"
              alt="Calyx Technologies logo"
              style={{ width: 66, height: 66, objectFit: "contain" }}
            />
            Calyx Technologies
          </a>
          <div className="nav-links">
            <a href="#services" onClick={scrollTo("services")}>
              Services
            </a>
            <a href="#about" onClick={scrollTo("about")}>
              About
            </a>
            <a href="#contact" onClick={scrollTo("contact")}>
              Contact
            </a>
          </div>
          <a
            href="https://wa.me/2202386441"
            target="_blank"
            rel="noreferrer"
            className="nav-cta"
          >
            Let's talk
          </a>
          <button
            className="nav-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
        <div className={`nav-mobile${open ? " open" : ""}`}>
          {/* <div className="nav-mobile"> */}
          <a href="#services" onClick={scrollTo("services")}>
            Services
          </a>
          <a href="#about" onClick={scrollTo("about")}>
            About
          </a>
          <a href="#contact" onClick={scrollTo("contact")}>
            Contact
          </a>
        </div>
      </nav>

      {/* HERO */}
      <header id="top" className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="badge">● Available for new projects</span>
            <h1>
              IT services that help your business{" "}
              <span className="accent">look and move forward</span>
            </h1>
            <p className="lede">
              Websites, logos, CVs and job application support — built,
              delivered without the runaround.
            </p>
            <div className="cta-row">
              <a
                href="#services"
                className="btn btn-primary"
                onClick={scrollTo("services")}
              >
                Explore services
              </a>
              <a
                href="#contact"
                className="btn btn-secondary"
                onClick={scrollTo("contact")}
              >
                Get in touch
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <img src={hero1} alt="Calyx Technologies" />
          </div>
          {/* <div className="hero-visual">
            <svg viewBox="0 0 100 100">
              <rect x="12" y="18" width="76" height="54" rx="4" />
              <line x1="12" y1="30" x2="88" y2="30" />
              <circle cx="20" cy="24" r="1.6" fill="#fff" />
              <circle cx="26" cy="24" r="1.6" fill="#fff" />
              <line x1="22" y1="42" x2="60" y2="42" />
              <line x1="22" y1="50" x2="70" y2="50" />
              <line x1="22" y1="58" x2="50" y2="58" />
              <path d="M12 82l16-14 12 10 20-18 28 22" />
            </svg>
          </div> */}
        </div>
      </header>

      {/* SERVICES */}
      <section id="services" className="services">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">What we offer</span>
            <h2>Everything you need, in one place</h2>
            <p>Four focused services — no scope creep, no middlemen.</p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <div className="service-card" key={s.title}>
                <div className="icon-box">
                  <svg viewBox="0 0 24 24">
                    <path
                      d={s.icon}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    {/* TESTIMONIALS */}
<section id="testimonials" className="testimonials">
  <div className="testimonials-row">
    <div className="testimonials-label">
      <span>What clients<br />are saying</span>
    </div>
    <div className="marquee">
      <div className="marquee-track">
        {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
          <div className="testimonial-item" key={i}>
            <p className="quote">"{t.quote}"</p>
            <span className="author">{t.name} — {t.role}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

 {/* ABOUT */}
<section id="about" className="about">
<div className="wrap">
 
    <span className="eyebrow">About</span>
    <h4>Technology solutions built around your business.</h4>
    <p>
      Calyx Technologies provides practical IT services and technology
      consulting to help businesses build, improve, and maintain
      reliable digital solutions.
      
    </p>
    <p>
      We combine hands-on software development with a clear
      understanding of business needs, delivering solutions that are
      modern, scalable, and focused on real-world results.
    </p>
    <p>
      From websites and mobile applications to digital tools, IT consulting,
      and technology solutions, our approach is simple: understand the
      challenge, design the right solution, and deliver it professionally.
    </p>
 
  </div>
</section>

      {/* CONTACT */}
      <section id="contact">
        <div className="wrap">
          <div className="contact-card">
            <h2>Let's build something</h2>
            <p>
              Tell me what you're trying to get done — Get your response ASAP.
            </p>
            <div className="cta-row" style={{ justifyContent: "center" }}>
              <a
                href="mailto:Calyxtechnologies@gmail.com"
                className="btn btn-secondary"
              >
                Calyxtechnologies@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/alhagie-camara-93083b278"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Connect on LinkedIn
              </a>
              <a
                href="https://wa.me/2202386441"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Connect on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} Calyx Technologies</span>
          <span>Built by: Alhagie Camara</span>
        </div>
      </footer>
    </div>
  );
}
