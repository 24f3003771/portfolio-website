import { motion } from "framer-motion";
import { APPS_CONFIG } from "../config/apps";

export default function DesktopIcons({ onOpen }: { onOpen: (id: string) => void }) {
  const desktopApps = APPS_CONFIG.filter((app) => !app.inDock);

  return (
    <nav
      aria-label="Apps"
      className="absolute top-10 right-4 pt-3 grid grid-flow-col grid-rows-[repeat(6,96px)] gap-x-1 z-0"
    >
      {desktopApps.map((app, i) => (
        <motion.button
          key={app.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 + i * 0.04, type: "spring", stiffness: 260, damping: 20 }}
          onClick={() => onOpen(app.id)}
          aria-label={`Open ${app.name}`}
          className="flex flex-col items-center gap-1.5 w-[84px] pt-1 rounded-xl group focus:outline-none"
        >
          <div className={`w-[52px] h-[52px] rounded-[14px] flex items-center justify-center overflow-hidden shadow-[0_10px_24px_-8px_rgba(0,0,0,0.7)] transition-transform duration-200 group-hover:scale-110 group-hover:-translate-y-0.5 group-active:scale-95 ${app.bgClass}`}>
            {app.icon}
          </div>
          <span className="max-w-full text-[11px] leading-tight font-medium text-white/90 text-center px-1.5 py-0.5 rounded-md [text-shadow:0_1px_3px_rgba(0,0,0,0.8)] group-hover:bg-white/15 group-focus-visible:bg-blue-500/80 truncate">
            {app.name}
          </span>
        </motion.button>
      ))}
    </nav>
  );
}
