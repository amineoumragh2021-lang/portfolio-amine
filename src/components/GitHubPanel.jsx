import { Github, GitBranch, ArrowUpRight, BookMarked } from "lucide-react";
import { portfolio as p } from "../data/portfolio";
import { ExternalLink, SectionHeading } from "./UI";

export default function GitHubPanel() {
  return (
    <section
      className="dashboard-panel github-panel"
      aria-label="GitHub profile"
    >
      <SectionHeading {...p.githubPanel} compact />
      <div className="github-identity">
        <Github size={28} />
        <div>
          <strong>{p.name}</strong>
          <p>@{new URL(p.github).pathname.slice(1)}</p>
        </div>
      </div>
      <div className="git-branches" aria-hidden="true">
        <svg viewBox="0 0 300 70">
          <path d="M0 40 H290 M70 40 Q85 40 85 20 H175 Q195 20 195 40 M150 40 Q165 40 165 60 H230 Q250 60 250 40" />
          {[25, 70, 120, 150, 195, 250, 280].map((x) => (
            <circle cx={x} cy="40" r="4" key={x} />
          ))}
          <circle cx="132" cy="20" r="4" />
          <circle cx="204" cy="60" r="4" />
        </svg>
      </div>
      <p className="github-note">{p.githubPanel.subtitle}</p>
      <ul className="repository-list">
        {p.projects.map((project) => (
          <li key={project.id}>
            <ExternalLink
              href={project.github}
              label={`${project.name} GitHub repository`}
            >
              <BookMarked size={16} />
              <div>
                <strong>{project.name}</strong>
                <span>{project.technologies.slice(0, 3).join(" · ")}</span>
              </div>
              <ArrowUpRight size={15} />
            </ExternalLink>
          </li>
        ))}
      </ul>
      <ExternalLink href={p.github} className="text-link github-profile-link">
        <GitBranch size={15} />
        {p.githubPanel.cta}
        <ArrowUpRight size={15} />
      </ExternalLink>
    </section>
  );
}
