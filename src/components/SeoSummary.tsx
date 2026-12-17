import { SITE, SOCIALS } from "../config/site";

/** Visually hidden profile summary for crawlers & screen readers (used where no visible h1 exists). */
export default function SeoSummary() {
  return (
    <header className="sr-only">
      <h1>{SITE.name} — {SITE.role}</h1>
      <p>{SITE.education}. Based in {SITE.location}.</p>
      <p>{SITE.pastRoles}. Co-built Setu LMS 0→1, built DBE-OS for 3,000+ users and co-built Nova Unplugged in under 48 hours.</p>
      <nav aria-label="Profiles">
        <a href={SOCIALS.linkedin} rel="me">LinkedIn</a>
        <a href={SOCIALS.github} rel="me">GitHub</a>
        {SOCIALS.instagram && <a href={SOCIALS.instagram} rel="me">Instagram</a>}
        <a href={SITE.resume}>Resume (PDF)</a>
        <a href={`mailto:${SITE.email}`}>Email</a>
      </nav>
    </header>
  );
}
