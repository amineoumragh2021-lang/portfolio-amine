import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Atom,
  Code2,
  Layers,
  Database,
  BrainCircuit,
  Wrench,
  Monitor,
  Zap,
  Link,
  Power,
  SquarePen,
  Dumbbell,
  GitBranch,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolio as p } from "../data/portfolio";

const icons = {
  react: Atom,
  frontend: Monitor,
  backend: Power,
  database: Database,
  ai: BrainCircuit,
  tools: Wrench,
  api: Zap,
  link: Link,
  audit: SquarePen,
  fitness: Dumbbell,
  git: GitBranch,
  code: Code2,
  layers: Layers,
};
export function TechIcon({ name, ...props }) {
  const Icon = icons[name] || Code2;
  return <Icon strokeWidth={1.5} {...props} />;
}
export function Monogram() {
  return (
    <span className="monogram" aria-hidden="true">
      {p.initials}
    </span>
  );
}
export function StatusBadge({ compact = false }) {
  return (
    <span className={`status-badge ${compact ? "compact-status" : ""}`}>
      <i aria-hidden="true" />
      {p.availability}
    </span>
  );
}
export function ExternalLink({ href, children, className = "", label }) {
  return href ? (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  ) : (
    <span
      className={`${className} disabled-link`}
      aria-disabled="true"
      aria-label={`${label || "Link"} unavailable`}
    >
      {children}
    </span>
  );
}
export function CVButton({ compact = false }) {
  return p.cvUrl ? (
    <a
      className={`button button-secondary ${compact ? "button-small" : ""}`}
      href={p.cvUrl}
      download
    >
      <Download size={15} />
      Download CV
    </a>
  ) : (
    <button
      className={`button button-secondary ${compact ? "button-small" : ""}`}
      disabled
      title="CV not yet available"
    >
      <Download size={15} />
      CV coming soon
    </button>
  );
}
export function SocialLinks({ labels = false }) {
  return (
    <div className={`social-links ${labels ? "with-labels" : ""}`}>
      <ExternalLink href={p.github} label="GitHub">
        <Github size={18} />
        {labels && "GitHub"}
      </ExternalLink>
      <ExternalLink href={p.linkedin} label="LinkedIn">
        <Linkedin size={18} />
        {labels && "LinkedIn"}
      </ExternalLink>
      <ExternalLink href={p.whatsapp} label="WhatsApp">
        <MessageCircle size={18} />
        {labels && "WhatsApp"}
      </ExternalLink>
      <a href={`mailto:${p.email}`} aria-label="Email Amine">
        <Mail size={18} />
        {labels && "Email"}
      </a>
    </div>
  );
}
export function SectionHeading({ eyebrow, title, subtitle, compact = false }) {
  return (
    <div className={`section-heading ${compact ? "compact-heading" : ""}`}>
      <p className="eyebrow">
        {eyebrow}
        <span aria-hidden="true" />
      </p>
      <h2>{title}</h2>
      {subtitle && <p className="section-description">{subtitle}</p>}
    </div>
  );
}
export function Reveal({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? undefined : { opacity: [0.65, 1], y: [12, 0] }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
export function ArrowLink({ href, children }) {
  return (
    <ExternalLink href={href} className="text-link">
      {children}
      <ArrowUpRight size={15} />
    </ExternalLink>
  );
}
