import { useEffect, useRef, useState } from "react";
import { portfolio as p } from "../data/portfolio";
import { TechIcon } from "./UI";

const symbols = {
  React: "react",
  JavaScript: "code",
  Laravel: "layers",
  "Spring Boot": "backend",
  FastAPI: "api",
  LangChain: "link",
  "Mistral AI": "ai",
  ChromaDB: "database",
  MySQL: "database",
  Git: "git",
};
export default function TechnologyStrip() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      className={`technology-strip ${visible ? "is-visible" : ""}`}
      ref={ref}
      aria-label="Technologies I work with"
    >
      <p className="eyebrow">
        BUILT WITH
        <br />
        PURPOSE
      </p>
      <div className="technology-window">
        <div className="technology-track">
          {[0, 1].map((copy) => (
            <ul
              className="technology-list"
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {p.technologies.map((name) => (
                <li key={name}>
                  <TechIcon name={symbols[name]} size={23} />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
