import { useState } from "react";
import { portfolio as p } from "../data/portfolio";
import "./FreelanceServices.css";

const offers = [
 ["Site vitrine",800,"1 à 5 pages, responsive, contact et WhatsApp."],
 ["E-commerce",2000,"Catalogue, panier, commandes et administration."],
 ["Application de gestion",2500,"Dashboard, base de données et gestion métier."],
 ["Refonte de site web",600,"Modernisation et adaptation mobile."],
 ["Maintenance",150,"Petites corrections et mises à jour."]
];
export default function FreelanceServices() {
 const [service,setService]=useState(offers[0][0]);
 const [name,setName]=useState("");
 const [details,setDetails]=useState("");
 function submit(e){
  e.preventDefault();
  const message = ["Bonjour Amine, je souhaite un devis.","Nom : "+name,"Service : "+service,"Projet : "+details].join("\n");
  window.location.assign(p.whatsapp+"?text="+encodeURIComponent(message));
 }
 return <section id="services" className="page-width freelance-services" aria-labelledby="services-title">
 <p className="eyebrow">Services freelance · Maroc</p>
 <h2 id="services-title">Des solutions pour votre activité.</h2>
 <p>Offre de lancement : 20 % pour les trois premiers clients, sous réserve de disponibilité.</p>
 <div className="freelance-grid">{offers.map(([title,price,desc])=><article key={title} className="freelance-card">
 <h3>{title}</h3><p>{desc}</p><small>À partir de</small><strong>{price.toLocaleString("fr-MA")} DH</strong>
 <p>Offre lancement : {price*0.8} DH</p>
 <a className="button button-secondary" href="#devis" onClick={()=>setService(title)}>Demander un devis</a>
 </article>)}</div>
 <p>Devis gratuit · 50 % d’acompte, 50 % à la livraison · Deux modifications simples incluses. Domaine et hébergement payants non inclus. Prix final selon le périmètre convenu.</p>
 <form id="devis" className="freelance-form" onSubmit={submit}>
 <h2>Parlons de votre projet</h2>
 <label>Votre nom<input required maxLength={100} value={name} onChange={e=>setName(e.target.value)} /></label>
 <label>Service<select value={service} onChange={e=>setService(e.target.value)}>{offers.map(([title])=><option key={title}>{title}</option>)}</select></label>
 <label>Votre projet<textarea required maxLength={2000} rows={4} value={details} onChange={e=>setDetails(e.target.value)} /></label>
 <button className="button button-primary" type="submit">Continuer sur WhatsApp</button>
 <small>WhatsApp s’ouvrira avec votre message préparé. Vous devrez l’envoyer vous-même.</small>
 </form></section>;
}
