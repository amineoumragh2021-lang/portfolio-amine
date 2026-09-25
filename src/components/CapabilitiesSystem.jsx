import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolio as p } from "../data/portfolio";
import { Monogram, SectionHeading, TechIcon } from "./UI";

export default function CapabilitiesSystem() {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();
  const skill = p.skills[selected];
  return (
    <section className="dashboard-panel capabilities-panel" id="stack">
      <SectionHeading {...p.capabilities} compact />
      <div className="capability-desktop">
        <div className="capability-map">
          <svg viewBox="0 0 400 280" aria-hidden="true">
            <ellipse cx="200" cy="145" rx="160" ry="90" />
            <ellipse cx="200" cy="145" rx="130" ry="65" />
            <ellipse cx="200" cy="145" rx="95" ry="45" />
            {[
              [88, 60],
              [285, 48],
              [342, 152],
              [240, 247],
              [65, 214],
            ].map(([x, y]) => (
              <path key={x} d={`M200 145 L${x} ${y}`} />
            ))}
          </svg>
          <div className="capability-core" aria-hidden="true">
            <Monogram />
          </div>
          <div
            className="capability-tabs"
            role="tablist"
            aria-label="Skill categories"
          >
            {p.skills.map((s, i) => (
              <button
                key={s.name}
                id={`skill-tab-${i}`}
                role="tab"
                aria-label={s.name}
                aria-selected={selected === i}
                aria-controls="skill-panel"
                tabIndex={selected === i ? 0 : -1}
                className={`capability-node node-${i} accent-${s.color} ${selected === i ? "selected" : ""}`}
                onClick={() => setSelected(i)}
                onKeyDown={(e) => {
                  const keys = [
                    "ArrowRight",
                    "ArrowDown",
                    "ArrowLeft",
                    "ArrowUp",
                    "Home",
                    "End",
                  ];
                  if (!keys.includes(e.key)) return;
                  e.preventDefault();
                  const next =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? p.skills.length - 1
                        : (i +
                            (["ArrowRight", "ArrowDown"].includes(e.key)
                              ? 1
                              : -1) +
                            p.skills.length) %
                          p.skills.length;
                  setSelected(next);
                  document.getElementById(`skill-tab-${next}`)?.focus();
                }}
              >
                <span>
                  <TechIcon name={s.icon} size={22} />
                </span>
                <b>{s.shortName || s.name}</b>
              </button>
            ))}
          </div>
        </div>
        <div
          className="skill-detail"
          role="tabpanel"
          id="skill-panel"
          aria-labelledby={`skill-tab-${selected}`}
          tabIndex={0}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected}
              initial={reduced ? false : { opacity: 0.5, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0.5 }}
              transition={{ duration: 0.15 }}
            >
              <p>{skill.description}</p>
              <div className="tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="capability-mobile">
        {p.skills.map((s) => (
          <details key={s.name} className={`skill-accordion accent-${s.color}`}>
            <summary>
              <TechIcon name={s.icon} size={21} />
              <span>{s.name}</span>
              <ChevronDown size={16} />
            </summary>
            <p>{s.description}</p>
            <ul>
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
