import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { portfolio as p } from "../data/portfolio";
import { CVButton, Monogram, StatusBadge } from "./UI";

export default function FloatingNavigation() {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);
  const activeRef = useRef("about");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3;
      const threshold = atBottom
        ? window.innerHeight
        : window.innerHeight * 0.4;
      const candidates = p.navigation
        .map((item) => ({
          id: item.id,
          top:
            document.getElementById(item.id)?.getBoundingClientRect().top ??
            Infinity,
        }))
        .filter((item) => item.top <= threshold);
      const nearestTop = Math.max(...candidates.map((item) => item.top));
      const nearest = candidates.filter(
        (item) => Math.abs(item.top - nearestTop) < 30,
      );
      // Side-by-side panels share a scroll position: preserve the selected panel.
      const linkedPanel = nearest.find(
        (item) => item.id === window.location.hash.slice(1),
      );
      const current =
        linkedPanel?.id ||
        (nearest.some((item) => item.id === activeRef.current)
          ? activeRef.current
          : nearest[0]?.id || "about");
      activeRef.current = current;
      setActive(current);
    };
    const observer = new IntersectionObserver(update, {
      rootMargin: "-15% 0px -50% 0px",
      threshold: [0, 0.1, 0.5, 1],
    });
    p.navigation.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const onHash = () => {
      const id = window.location.hash.slice(1);
      if (p.navigation.some((item) => item.id === id)) {
        activeRef.current = id;
        setActive(id);
      }
    };
    window.addEventListener("hashchange", onHash);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (e) => {
      if (!header.current?.contains(e.target)) setOpen(false);
    };
    window.addEventListener("keydown", close);
    window.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  return (
    <>
      <header className="site-header" ref={header}>
        <div className="header-inner">
          <a
            className="brand"
            href="#about"
            aria-label={`${p.name}, home`}
            onClick={() => setOpen(false)}
          >
            <Monogram />
            <span>{p.name}</span>
          </a>
          <nav
            id="primary-navigation"
            className={`floating-nav ${open ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            <span className="nav-beacon" aria-hidden="true" />
            {p.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                onClick={() => {
                  activeRef.current = item.id;
                  setActive(item.id);
                  setOpen(false);
                }}
              >
                {active === item.id && (
                  <motion.span
                    className="nav-active"
                    layoutId="navigation-active"
                    transition={{ duration: 0.25 }}
                  />
                )}
                <span>{item.label}</span>
              </a>
            ))}
            <div className="mobile-nav-extra">
              <StatusBadge />
              <CVButton />
            </div>
          </nav>
          <div className="header-actions">
            <a className="header-availability" href="#contact">
              <StatusBadge compact />
              <ArrowUpRight size={13} />
            </a>
            <CVButton compact />
            <button
              ref={toggle}
              className="menu-toggle"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="primary-navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <aside className="side-rail" aria-label="Section shortcuts">
        <div>
          {p.navigation.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "active" : ""}
              aria-label={item.label}
            >
              {String(i + 1).padStart(2, "0")}
            </a>
          ))}
        </div>
        <p>
          IDEAS
          <br />
          CODE
          <br />
          PEOPLE
          <br />
          IMPACT
        </p>
        <span>
          TÉMARA
          <br />
          MOROCCO
          <i />
        </span>
      </aside>
    </>
  );
}
