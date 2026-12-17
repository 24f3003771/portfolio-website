import { useState, useEffect, useRef } from "react";
import { Apple, Wifi, Battery, Search, Command, SlidersHorizontal, CornerDownLeft } from "lucide-react";
import { APPS_CONFIG } from "../config/apps";
import { motion, AnimatePresence } from "framer-motion";
import ControlCenter from "./ControlCenter";

export default function TopBar({ onOpen }: { onOpen?: (id: string) => void }) {
  const [time, setTime] = useState("");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [showSpotlight, setShowSpotlight] = useState(false);
  const [showControlCenter, setShowControlCenter] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);

  const results = APPS_CONFIG.filter((a) =>
    `${a.name} ${a.id}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  const closeSpotlight = () => {
    setShowSpotlight(false);
    setQuery("");
    setSel(0);
  };

  const launch = (id: string) => {
    onOpen?.(id);
    closeSpotlight();
  };

  // Ctrl/Cmd + K or Ctrl/Cmd + Space opens Spotlight
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key.toLowerCase() === "k" || e.code === "Space")) {
        e.preventDefault();
        setShowSpotlight((v) => !v);
      }
      if (e.key === "Escape") closeSpotlight();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = (menu: string) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  return (
    <>
      <div className="w-full h-8 bg-black/25 backdrop-blur-2xl backdrop-saturate-150 text-white/90 flex items-center justify-between px-4 text-[12.5px] font-medium z-50 fixed top-0 select-none border-b border-white/[0.06]">
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Apple size={14} className="hover:text-white cursor-pointer" onClick={() => toggleMenu("apple")} />
            {activeMenu === "apple" && (
              <div ref={menuRef} className="absolute top-full left-0 mt-1 w-48 glass bg-black/80 rounded-md py-1 border border-white/20 shadow-xl">
                <div className="px-4 py-1 hover:bg-blue-500 cursor-pointer">About This Mac</div>
                <div className="h-px bg-white/20 my-1"></div>
                <div className="px-4 py-1 hover:bg-blue-500 cursor-pointer">System Settings...</div>
                <div className="h-px bg-white/20 my-1"></div>
                <div className="px-4 py-1 hover:bg-blue-500 cursor-pointer">Sleep</div>
                <div className="px-4 py-1 hover:bg-blue-500 cursor-pointer">Restart...</div>
                <div className="px-4 py-1 hover:bg-blue-500 cursor-pointer">Shut Down...</div>
              </div>
            )}
          </div>
          <span className="font-semibold text-white cursor-default">Ishaan Jha</span>
          <span className="hover:text-white cursor-pointer hidden sm:block">File</span>
          <span className="hover:text-white cursor-pointer hidden sm:block">Edit</span>
          <span className="hover:text-white cursor-pointer hidden sm:block">View</span>
          <span className="hover:text-white cursor-pointer hidden sm:block">Go</span>
          <span className="hover:text-white cursor-pointer hidden sm:block">Window</span>
          <span className="hover:text-white cursor-pointer hidden sm:block">Help</span>
        </div>
        
        <div className="flex items-center gap-4 relative">
          {/* Spotlight Search Toggle */}
          <Search size={14} className="cursor-pointer hover:text-white" aria-label="Spotlight search" onClick={() => setShowSpotlight(!showSpotlight)} />
          
          {/* Wifi Menu */}
          <div className="relative">
            <Wifi size={14} className="cursor-pointer hover:text-white" onClick={() => toggleMenu("wifi")} />
            {activeMenu === "wifi" && (
              <div ref={menuRef} className="absolute top-full right-0 mt-1 w-64 glass bg-black/80 rounded-md py-2 px-3 border border-white/20 shadow-xl">
                <div className="font-semibold mb-2">Wi-Fi</div>
                <div className="flex items-center justify-between px-2 py-1 bg-blue-500 rounded text-white">
                  <div className="flex items-center gap-2"><Wifi size={14} /> ishaanjha-5G</div>
                </div>
                <div className="h-px bg-white/20 my-2"></div>
                <div className="font-semibold mb-1 opacity-70">Known Networks</div>
                <div className="px-2 py-1 hover:bg-white/10 rounded cursor-pointer text-white/80">Campus-Guest</div>
                <div className="px-2 py-1 hover:bg-white/10 rounded cursor-pointer text-white/80">IIM-B_Student</div>
              </div>
            )}
          </div>

          {/* Battery Menu */}
          <div className="relative">
            <Battery size={14} className="cursor-pointer hover:text-white" onClick={() => toggleMenu("battery")} />
            {activeMenu === "battery" && (
              <div ref={menuRef} className="absolute top-full right-0 mt-1 w-48 glass bg-black/80 rounded-md py-2 border border-white/20 shadow-xl">
                <div className="px-4 py-1 font-semibold border-b border-white/10 pb-2 mb-1">
                  Battery: 100%
                </div>
                <div className="px-4 py-1 text-white/70">Power Source: Power Adapter</div>
              </div>
            )}
          </div>
          
          {/* Control Center Toggle */}
          <div className="relative">
            <SlidersHorizontal size={14} className={`cursor-pointer ${showControlCenter ? 'text-white' : 'hover:text-white'}`} onClick={() => setShowControlCenter(!showControlCenter)} />
          </div>

          <span>{time}</span>
        </div>
      </div>
      
      <ControlCenter isOpen={showControlCenter} onClose={() => setShowControlCenter(false)} />

      {/* Spotlight Search Overlay */}
      <AnimatePresence>
        {showSpotlight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center pt-[18vh] bg-black/30 backdrop-blur-[2px]"
            onMouseDown={closeSpotlight}
          >
            <motion.div
              initial={{ scale: 0.96, y: -12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: -12 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              onMouseDown={(e) => e.stopPropagation()}
              className="w-[620px] max-w-[92vw] rounded-2xl glass-dark bg-[#101018]/80 overflow-hidden"
            >
              <div className="flex items-center px-4 h-16 border-b border-white/[0.07]">
                <Search size={22} className="text-white/45" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setSel(0); }}
                  placeholder="Search apps — About, Projects, Experience…"
                  aria-label="Search apps"
                  className="w-full bg-transparent border-none outline-none text-white text-xl px-3 placeholder-white/30"
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") { e.preventDefault(); setSel((n) => Math.min(n + 1, results.length - 1)); }
                    if (e.key === "ArrowUp") { e.preventDefault(); setSel((n) => Math.max(n - 1, 0)); }
                    if (e.key === "Enter" && results[sel]) launch(results[sel].id);
                  }}
                />
                <div className="text-white/30 flex items-center gap-1 text-xs shrink-0">
                  <Command size={13} /> K
                </div>
              </div>
              <div className="max-h-[340px] overflow-y-auto p-2 custom-scrollbar">
                {results.length === 0 && (
                  <div className="px-3 py-6 text-center text-sm text-white/40">No apps match “{query}”</div>
                )}
                {results.map((a, idx) => (
                  <button
                    key={a.id}
                    onMouseEnter={() => setSel(idx)}
                    onClick={() => launch(a.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors ${idx === sel ? "bg-white/[0.12]" : ""}`}
                  >
                    <div className={`w-8 h-8 rounded-[9px] flex items-center justify-center overflow-hidden shrink-0 ${a.bgClass} [&>svg]:w-[70%] [&>svg]:h-[70%] [&>img]:w-full [&>img]:h-full`}>
                      {a.icon}
                    </div>
                    <span className="text-sm text-white flex-1">{a.name}</span>
                    {idx === sel && <CornerDownLeft size={14} className="text-white/40" />}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
