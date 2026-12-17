import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Mail, Sparkles, TerminalSquare, User, FolderGit2, FileText } from "lucide-react";
import { SITE, SOCIALS } from "../config/site";
import { LinkedInIcon, GitHubIcon, InstagramIcon } from "./BrandIcons";
import ishaanPhoto from "../assets/ishaan.jpg";

const ROTATING = [
  "helping manufacturing SMEs grow with Wadhwani Foundation",
  "building 0→1 products in days, not months",
  "running startup ecosystem events for 200+ people",
  "studying business at IIM Bangalore",
  "studying data science at IIT Madras",
];

const STATS = [
  { value: "10K+", label: "ecosystem records built" },
  { value: "3,000+", label: "users on DBE-OS" },
  { value: "20K+", label: "campaign interactions" },
  { value: "<48h", label: "to ship Nova" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function DesktopHero({ onOpen }: { onOpen: (id: string) => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ROTATING.length), 2800);
    return () => clearInterval(t);
  }, []);

  const socials = [
    { href: SOCIALS.linkedin, label: "LinkedIn", icon: <LinkedInIcon size={17} />, hover: "hover:bg-[#0a66c2] hover:border-[#0a66c2]" },
    { href: SOCIALS.github, label: "GitHub", icon: <GitHubIcon size={17} />, hover: "hover:bg-white hover:text-black hover:border-white" },
    ...(SOCIALS.instagram
      ? [{ href: SOCIALS.instagram, label: "Instagram", icon: <InstagramIcon size={17} />, hover: "hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:border-pink-500" }]
      : []),
    { href: `mailto:${SITE.email}`, label: "Email", icon: <Mail size={17} />, hover: "hover:bg-cyan-500 hover:border-cyan-500" },
  ];

  const item = (d: number) => ({
    initial: { opacity: 0, y: 18, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, delay: d, ease },
  });

  return (
    <section
      aria-label="Introduction"
      className="absolute inset-0 flex items-center justify-center pointer-events-none pt-8 pb-28 px-8 xl:pl-[400px] pr-[210px]"
    >
      <div className="pointer-events-auto max-w-[700px] w-full">
        <motion.div {...item(0.1)} className="flex items-center gap-3 mb-6">
          <div className="relative">
            <img src={ishaanPhoto} alt="Ishaan Jha" width={44} height={44} className="w-11 h-11 rounded-full object-cover ring-2 ring-white/20" />
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#0b0b14]" />
          </div>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark text-[12px] text-white/80">
            <span className="relative flex w-2 h-2">
              <span className="ping-soft absolute inset-0 rounded-full bg-emerald-400" />
              <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
            </span>
            {SITE.location} · open to collaborate
          </span>
        </motion.div>

        <motion.h1 {...item(0.2)} className="text-[clamp(56px,7.5vw,104px)] leading-[0.92] font-bold tracking-[-0.045em] text-white">
          Ishaan{" "}
          <span className="font-display italic font-normal tracking-[-0.02em] text-gradient pr-2">Jha</span>
        </motion.h1>

        <motion.p {...item(0.3)} className="mt-5 text-lg text-white/90 font-medium">
          {SITE.role}
          <span className="block text-[15px] text-white/50 font-normal mt-0.5">{SITE.pastRoles} · IIM Bangalore × IIT Madras</span>
        </motion.p>

        <motion.div {...item(0.35)} className="mt-1.5 h-7 text-[17px] text-white/55 flex items-center gap-1.5 overflow-hidden">
          <Sparkles size={15} className="text-amber-300 shrink-0" />
          <span className="shrink-0">Currently</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={i}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              className="text-white/85 truncate"
            >
              {ROTATING[i]}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        <motion.dl {...item(0.45)} className="mt-8 grid grid-cols-4 gap-px rounded-2xl overflow-hidden glass-dark">
          {STATS.map((s) => (
            <div key={s.label} className="px-4 py-3.5 bg-black/10">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight text-white">{s.value}</dd>
              <dd className="text-[11px] text-white/50 mt-0.5 leading-tight">{s.label}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div {...item(0.55)} className="mt-8 flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => onOpen("finder")}
            className="group inline-flex items-center gap-2 h-11 px-4 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition shadow-[0_8px_30px_rgba(255,255,255,0.15)]"
          >
            <User size={16} /> About me
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button
            onClick={() => onOpen("safari")}
            className="inline-flex items-center gap-2 h-11 px-4 rounded-full glass-dark text-sm font-semibold text-white hover:bg-white/15 transition"
          >
            <FolderGit2 size={16} /> Projects
          </button>
          <button
            onClick={() => onOpen("terminal")}
            className="inline-flex items-center gap-2 h-11 px-4 rounded-full glass-dark text-sm font-semibold text-white hover:bg-white/15 transition"
          >
            <TerminalSquare size={16} /> Terminal
          </button>
          <a
            href={SITE.resume}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 h-11 px-4 rounded-full glass-dark text-sm font-semibold text-amber-200 hover:bg-amber-400/20 transition"
          >
            <FileText size={16} /> Resume
          </a>

          <span className="w-px h-7 bg-white/15 mx-0.5" />

          <nav aria-label="Social profiles" className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="me noopener noreferrer"
                aria-label={`Ishaan Jha on ${s.label}`}
                title={s.label}
                className={`w-11 h-11 rounded-full glass-dark flex items-center justify-center text-white/85 transition-all hover:-translate-y-0.5 ${s.hover}`}
              >
                {s.icon}
              </a>
            ))}
          </nav>
        </motion.div>

        <motion.p {...item(0.7)} className="mt-6 text-[12px] text-white/35">
          Tip: press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/60 font-sans">Ctrl</kbd> +{" "}
          <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/60 font-sans">K</kbd> to search every app.
        </motion.p>
      </div>
    </section>
  );
}
