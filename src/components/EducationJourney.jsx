import { GraduationCap, MapPin, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolio as p } from "../data/portfolio";
import { SectionHeading } from "./UI";

export default function EducationJourney() {
  const reduced = useReducedMotion();
  return (
    <section className="dashboard-panel journey-panel" id="journey">
      <SectionHeading {...p.journey} compact />
      <div className="journey-timeline">
        <motion.div
          className="timeline-progress"
          initial={false}
          whileInView={reduced ? undefined : { scaleY: [0.1, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />
        {p.education.map((item) => (
          <article key={item.title} className="education-entry">
            <span className="timeline-dot" />
            <p className="timeline-period">{item.period}</p>
            <div className="education-icon">
              <GraduationCap size={25} />
              <span>{item.level}</span>
            </div>
            <h3>{item.institution}</h3>
            <p className="education-program">{item.title}</p>
            <p className="education-description">{item.description}</p>
            <p className="education-location">
              <MapPin size={13} />
              {p.location}
            </p>
          </article>
        ))}
      </div>
      <div className="journey-next">
        <ArrowUpRight size={17} />
        <p>{p.journey.closing}</p>
      </div>
    </section>
  );
}
