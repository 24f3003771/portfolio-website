import { SITE, SOCIALS } from "../config/site";

/** Visually hidden profile summary for crawlers & screen readers (used where no visible h1 exists). */
export default function SeoSummary() {
  return (
    <header className="sr-only">
      <h1>{SITE.name} — {SITE.role}</h1>
      <p>{SITE.education}. Based in {SITE.location}.</p>
      <p>Leads a 30-member team across tech, marketing and sales at Ecofone. Built DBE-OS for 3,000+ students and co-built Nova Unplugged in under 48 hours.</p>
      <nav aria-label="Profiles">
        <a href={SOCIALS.linkedin} rel="me">LinkedIn</a>
        <a href={SOCIALS.github} rel="me">GitHub</a>
        {SOCIALS.instagram && <a href={SOCIALS.instagram} rel="me">Instagram</a>}
        <a href={`mailto:${SITE.email}`}>Email</a>
      </nav>
    </header>
  );
}
