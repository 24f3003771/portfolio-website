import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { ReactNode } from "react";
import { Mail, FileText } from "lucide-react";
import { APPS_CONFIG } from "../config/apps";
import { SITE, SOCIALS } from "../config/site";
import { LinkedInIcon, GitHubIcon, InstagramIcon } from "./BrandIcons";

const BASE = 50;
const MAX = 82;
const RANGE = 150;

function DockItem({
  mouseX,
  label,
  children,
  onClick,
  href,
  active,
}: {
  mouseX: MotionValue<number>;
  label: string;
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  active?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const distance = useTransform(mouseX, (x) => {
    const b = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return x - b.x - b.width / 2;
  });
  const sizeRaw = useTransform(distance, [-RANGE, 0, RANGE], [BASE, MAX, BASE]);
  const size = useSpring(sizeRaw, { mass: 0.1, stiffness: 170, damping: 14 });

  const inner = (
    <motion.div
      ref={ref}
      style={{ width: size, height: size }}
      whileTap={{ scale: 0.88 }}
      className="relative group flex items-center justify-center cursor-pointer"
    >
      {children}
      <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg text-[11px] font-medium text-white bg-black/75 border border-white/10 backdrop-blur-md whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
        {label}
      </span>
      {active && <span className="absolute -bottom-2 w-1 h-1 rounded-full bg-white/90 shadow-[0_0_6px_white]" />}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="me noopener noreferrer" aria-label={label}>
        {inner}
      </a>
    );
  }
  return (
    <button onClick={onClick} aria-label={`Open ${label}`}>
      {inner}
    </button>
  );
}

export default function Dock({ onOpen, openWindows = [] }: { onOpen: (id: string) => void; openWindows?: string[] }) {
  const mouseX = useMotionValue(Infinity);
  const dockApps = APPS_CONFIG.filter((app) => app.inDock);

  const tile = "w-full h-full rounded-[22%] flex items-center justify-center shadow-lg overflow-hidden";
  const socials = [
    { label: "LinkedIn", href: SOCIALS.linkedin, el: <div className={`${tile} bg-[#0a66c2]`}><LinkedInIcon size={24} className="text-white w-1/2 h-1/2" /></div> },
    { label: "GitHub", href: SOCIALS.github, el: <div className={`${tile} bg-gradient-to-br from-neutral-700 to-black border border-white/10`}><GitHubIcon size={24} className="text-white w-1/2 h-1/2" /></div> },
    ...(SOCIALS.instagram
      ? [{ label: "Instagram", href: SOCIALS.instagram, el: <div className={`${tile} bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600`}><InstagramIcon size={24} className="text-white w-1/2 h-1/2" /></div> }]
      : []),
    { label: "Resume (PDF)", href: SITE.resume, el: <div className={`${tile} bg-gradient-to-br from-amber-300 to-orange-500`}><FileText className="text-white w-1/2 h-1/2" /></div> },
    { label: "Email me", href: `mailto:${SITE.email}`, el: <div className={`${tile} bg-gradient-to-br from-cyan-400 to-blue-600`}><Mail className="text-white w-1/2 h-1/2" /></div> },
  ];

  return (
    <nav aria-label="Dock" className="fixed bottom-3 w-full flex justify-center z-50 pointer-events-none px-2">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 120, damping: 18 }}
        className="glass-dark pointer-events-auto flex items-end gap-2.5 h-[70px] px-3 pb-[10px] rounded-[26px]"
      >
        {dockApps.map((app) => (
          <DockItem key={app.id} mouseX={mouseX} label={app.name} onClick={() => onOpen(app.id)} active={openWindows.includes(app.id)}>
            <div className={`${tile} ${app.bgClass} [&>svg]:w-[62%] [&>svg]:h-[62%] [&>img]:w-full [&>img]:h-full`}>{app.icon}</div>
          </DockItem>
        ))}
        <span className="self-center w-px h-10 bg-white/15 mx-1" />
        {socials.map((s) => (
          <DockItem key={s.label} mouseX={mouseX} label={s.label} href={s.href}>
            {s.el}
          </DockItem>
        ))}
      </motion.div>
    </nav>
  );
}
