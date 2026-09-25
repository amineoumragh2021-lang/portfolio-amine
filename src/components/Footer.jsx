import { ArrowUp } from "lucide-react";
import { portfolio as p } from "../data/portfolio";
export default function Footer() {
  return (
    <footer className="site-footer page-width">
      <p>
        <strong>{p.name}</strong>
        <span>{p.footer.signature}</span>
      </p>
      <nav aria-label="Footer navigation">
        {p.navigation.map((item) => (
          <a href={`#${item.id}`} key={item.id}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="back-to-top" href="#about">
        {p.footer.backToTop}
        <ArrowUp size={14} />
      </a>
    </footer>
  );
}
