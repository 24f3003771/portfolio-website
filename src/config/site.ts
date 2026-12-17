// Single source of truth for profile + social links.
// To add Instagram later, set `instagram` to your profile URL — the hero, dock and
// SEO block pick it up automatically. (Also add it to "sameAs" in index.html.)

export const SITE = {
  url: "https://ishaan-jha.mybuildspace.in",
  name: "Ishaan Jha",
  role: "SME Ecosystem Intern @ Wadhwani Foundation (NEN)",
  pastRoles: "ex-Founder Office @ Ecofone · Setu (Hundred Plus)",
  education: "IIM Bangalore (BBA DBE, 2025–28) · IIT Madras (BS Data Science, 2024–28)",
  location: "Lucknow, India",
  resume: "/Ishaan_Jha_Resume.pdf",
  email: "ishaanjha.in@gmail.com",
};

export const SOCIALS: {
  linkedin: string;
  github: string;
  instagram: string | null;
} = {
  linkedin: "https://www.linkedin.com/in/ishaanjha-2b6977340",
  github: "https://github.com/24f3003771",
  instagram: null,
};
