import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Github,
  ExternalLink as ExternalIcon,
  Sparkles,
} from "lucide-react";
import { portfolio as p } from "../data/portfolio";
import { ExternalLink, Reveal, SectionHeading, TechIcon } from "./UI";
import { useAmbientMotion } from "../hooks/useAmbientMotion";

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      <ExternalLink
        href={project.github}
        label={`${project.name} source code on GitHub`}
        className="text-link"
      >
        <Github size={15} />
        Source code
        <ArrowUpRight size={14} />
      </ExternalLink>
      <ExternalLink
        href={project.demo}
        label={`${project.name} live demo`}
        className="text-link"
      >
        <ExternalIcon size={14} />
        {project.demo ? "Live demo" : "Demo unavailable"}
      </ExternalLink>
    </div>
  );
}
function CaseDetails({ project }) {
  return (
    <details className="case-details">
      <summary>
        Explore the case study
        <ChevronDown size={15} />
      </summary>
      <div className="case-details-body">
        <h4>What it does</h4>
        <ul className="feature-list">
          {project.features.map((feature) => (
            <li key={feature}>
              <Check size={13} />
              {feature}
            </li>
          ))}
        </ul>
        {project.sample && (
          <div className="query-example">
            <h4>From question to query</h4>
            <label>
              Natural-language question
              <input readOnly value={project.sample.question} />
            </label>
            <pre>
              <code>{project.sample.sql}</code>
            </pre>
            <div className="results-table">
              <table>
                <caption>Sample results</caption>
                <thead>
                  <tr>
                    <th scope="col">Product</th>
                    <th scope="col">Total sales</th>
                  </tr>
                </thead>
                <tbody>
                  {project.sample.rows.map(([name, total]) => (
                    <tr key={name}>
                      <td>{name}</td>
                      <td>{total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>{project.sample.caption}</p>
          </div>
        )}
      </div>
    </details>
  );
}
function ProjectCaseStudy({ project, featured = false, index }) {
  const ref = useAmbientMotion();
  return (
    <article
      className={`case-study ambient-panel accent-${project.color} ${featured ? "case-featured" : "case-compact"}`}
      ref={ref}
      aria-labelledby={`${project.id}-heading`}
    >
      <div className="case-intro">
        <div className="case-category">
          <span className="project-number">0{index + 1}</span>
          <p className="eyebrow">{project.category}</p>
          {featured && (
            <span className="featured-badge">
              <Sparkles size={11} />
              Featured project
            </span>
          )}
        </div>
        <div className="case-title">
          <span className="project-symbol">
            <TechIcon name={project.icon} size={23} />
          </span>
          <h3 id={`${project.id}-heading`}>{project.name}</h3>
          <ExternalLink
            href={project.github}
            label={`Open ${project.name} repository`}
            className="round-link"
          >
            <ArrowUpRight size={21} />
          </ExternalLink>
        </div>
        <p className="case-tagline">{project.tagline}</p>
        <p className="case-description">{project.description}</p>
        <div className="tags">
          {project.technologies.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <figure className="case-visual">
        <ExternalLink
          href={project.github}
          label={`Explore ${project.name} repository`}
        >
          <img
            src={project.image}
            alt={`${project.name} interface concept showing ${featured ? "a natural-language question, generated SQL and results table" : project.id === "auditflow" ? "an audit dashboard with findings and corrective actions" : "training programs and coaching services"}`}
            width="1672"
            height="941"
            loading="lazy"
            decoding="async"
          />
        </ExternalLink>
        <figcaption>
          {p.work.imageCaption}
          <span aria-hidden="true">↗</span>
        </figcaption>
      </figure>
      {featured && (
        <ol
          className="architecture-flow"
          aria-label={`${project.name} architecture`}
        >
          {project.architecture.map((step, i) => (
            <li key={step}>
              <span>0{i + 1}</span>
              {step}
              {i < project.architecture.length - 1 && (
                <ArrowRight size={12} aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
      )}
      <dl className="case-facts">
        <div>
          <dt>My role</dt>
          <dd>{project.role}</dd>
        </div>
        <div>
          <dt>Challenge</dt>
          <dd>{project.challenge}</dd>
        </div>
        <div>
          <dt>Solution</dt>
          <dd>{project.solution}</dd>
        </div>
      </dl>
      <div className="case-bottom">
        <ProjectLinks project={project} />
        <CaseDetails project={project} />
      </div>
    </article>
  );
}
export default function FeaturedProjects() {
  return (
    <section
      className="work-section page-width"
      id="work"
      aria-labelledby="work-label"
    >
      <div id="work-label">
        <SectionHeading {...p.work} />
      </div>
      <div className="projects-layout">
        {p.projects.map((project, index) => (
          <Reveal
            className={index === 0 ? "featured-wrapper" : "compact-wrapper"}
            key={project.id}
            delay={index * 0.05}
          >
            <ProjectCaseStudy
              project={project}
              index={index}
              featured={index === 0}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
