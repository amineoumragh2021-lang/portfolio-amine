import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle, MapPin, GraduationCap } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolio as p } from "../data/portfolio";
import { Monogram, StatusBadge, TechIcon } from "./UI";
import { useAmbientMotion } from "../hooks/useAmbientMotion";

const NeuralDataOrb = lazy(() =>
  import("./NeuralDataOrb").catch(() => ({ default: () => null })),
);
function OrbitalSystem() {
  const [enhanced, setEnhanced] = useState(false);
  const container = useRef(null);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 769px)");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && desktop.matches) setEnhanced(true);
    });
    const enable = () => {
      if (desktop.matches) setEnhanced(true);
    };
    observer.observe(container.current);
    desktop.addEventListener("change", enable);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", enable);
    };
  }, []);
  return (
    <div
      className="orbital-system"
      ref={container}
      role="img"
      aria-label="A neural data sphere connecting React, Spring Boot, FastAPI, RAG and LangChain."
    >
      <div className="orb-fallback" aria-hidden="true">
        <div />
        <div />
        <div />
      </div>
      {enhanced && (
        <Suspense fallback={null}>
          <NeuralDataOrb />
        </Suspense>
      )}
      <div className="orb-orbit orbit-one" aria-hidden="true">
        <i />
      </div>
      <div className="orb-orbit orbit-two" aria-hidden="true">
        <i />
      </div>
      <div className="orb-orbit orbit-three" aria-hidden="true" />
      <div className="orb-core" aria-hidden="true">
        <span>AI</span>
        <p>
          IDEAS TO
          <br />
          IMPACT
        </p>
      </div>
      <div className="orb-platform" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      {p.hero.orbit.map((tech, i) => (
        <div
          key={tech.name}
          className={`orb-label orb-label-${i} accent-${tech.color}`}
          aria-hidden="true"
        >
          <span className="orb-icon">
            <TechIcon name={tech.icon} size={23} />
          </span>
          <span>{tech.name}</span>
        </div>
      ))}
      <p className="orb-caption" aria-hidden="true">
        {p.hero.signature}
      </p>
    </div>
  );
}
export default function HeroSection() {
  const ref = useAmbientMotion();
  const reduced = useReducedMotion();
  const [photoFailed, setPhotoFailed] = useState(false);
  useEffect(() => {
    const element = ref.current;
    let visible = true;
    const update = () => {
      element.dataset.visible = String(visible && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [ref]);
  return (
    <section
      className="hero-section ambient-panel"
      id="about"
      ref={ref}
      aria-labelledby="hero-heading"
    >
      <div className="hero-stars" aria-hidden="true" />
      <div className="moroccan-pattern" aria-hidden="true" />
      <div className="hero-grid page-width">
        <div className="hero-copy">
          <p className="eyebrow">{p.hero.eyebrow}</p>
          <h1 id="hero-heading">
            {[p.hero.headingStart, p.hero.headingAccent, p.hero.headingEnd].map(
              (line, i) => (
                <motion.span
                  key={line}
                  className={i === 1 ? "accent-text" : ""}
                  initial={false}
                  animate={
                    reduced ? undefined : { y: [14, 0], opacity: [0.65, 1] }
                  }
                  transition={{ delay: i * 0.08, duration: 0.65 }}
                >
                  {line}
                </motion.span>
              ),
            )}
          </h1>
          <p className="hero-identity">
            {p.name}
            <span> — {p.role}</span>
          </p>
          <p className="hero-intro">{p.intro}</p>
          <div className="hero-ctas">
            <motion.a
              whileHover={reduced ? undefined : { y: -2 }}
              className="button button-primary"
              href="#work"
            >
              {p.hero.primaryCta}
              <ArrowRight size={17} />
            </motion.a>
            <a className="button button-secondary" href="#contact">
              <MessageCircle size={17} />
              {p.hero.secondaryCta}
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <MapPin size={14} />
              {p.location}
            </span>
            <span>
              <GraduationCap size={17} />
              {p.hero.education}
            </span>
          </div>
        </div>
        <OrbitalSystem />
        <div className="hero-portrait">
          <div className="portrait-arch" aria-hidden="true" />
          {!photoFailed && p.profileImage ? (
            <img
              className="portrait-photo"
              src={p.profileImage}
              width="900"
              height="900"
              alt={`${p.name}, software engineering student`}
              fetchPriority="high"
              onError={() => setPhotoFailed(true)}
            />
          ) : (
            <div className="portrait-placeholder">
              <Monogram />
            </div>
          )}
          <div className="identity-panel">
            <p className="identity-name">{p.name}</p>
            <p className="eyebrow">{p.role}</p>
            <span>
              <MapPin size={14} />
              {p.location}
            </span>
            <span>
              <GraduationCap size={16} />
              {p.hero.education}
            </span>
            <StatusBadge />
            <blockquote>“{p.hero.quote}”</blockquote>
          </div>
          <p className="handwritten" aria-hidden="true">
            {p.hero.note.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </p>
        </div>
      </div>
      <div className="hero-bottom page-width">
        <span>{p.profile}</span>
        <a href="#work">
          Scroll to explore<span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
