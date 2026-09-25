import { useState } from "react";
import { ArrowRight, ChevronDown, Mail, MapPin } from "lucide-react";
import { portfolio as p } from "../data/portfolio";
import { CVButton, SocialLinks, StatusBadge } from "./UI";

export default function ContactSection() {
  const [status, setStatus] = useState("");
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`)}&body=${encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`)}`;
    setStatus(p.contact.formSuccess);
  }
  return (
    <section
      className="dashboard-panel contact-panel"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-skyline" aria-hidden="true">
        <svg viewBox="0 0 400 220">
          <path d="M0 200H32V177H54V200H95V159H114V200H147V142H174V200H198V107H205V51H209V22H214V51H219V107H226V200H255V157H276V200H315V173H350V200H400V220H0Z" />
          <path
            className="skyline-line"
            d="M-10 218Q30 95 95 77Q160 60 200 8Q240 60 305 77Q370 95 410 218"
          />
        </svg>
      </div>
      <p className="eyebrow">{p.contact.eyebrow}</p>
      <h2 id="contact-heading">{p.contact.heading}</h2>
      <p className="contact-text">{p.contact.text}</p>
      <StatusBadge />
      <div className="contact-actions">
        <a href={`mailto:${p.email}`} className="button button-primary">
          <Mail size={16} />
          {p.contact.emailCta}
          <ArrowRight size={16} />
        </a>
        <CVButton />
      </div>
      <a className="contact-email" href={`mailto:${p.email}`}>
        {p.email}
      </a>
      <SocialLinks />
      <p className="contact-location">
        <MapPin size={13} />
        {p.location}
      </p>
      <details className="contact-form-details">
        <summary>
          {p.contact.formToggle}
          <ChevronDown size={14} />
        </summary>
        <form onSubmit={submit}>
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            Your email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={200}
            />
          </label>
          <label>
            Your message
            <textarea name="message" rows={4} required maxLength={3000} />
          </label>
          <p className="form-notice">{p.contact.formNotice}</p>
          <button className="button button-primary" type="submit">
            Prepare email
            <ArrowRight size={15} />
          </button>
          <p className="form-status" role="status">
            {status}
          </p>
        </form>
      </details>
    </section>
  );
}
