import { useState } from "react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { X, Minus, Maximize2 } from "lucide-react";

interface WindowProps {
  id: string;
  title: string;
  children: ReactNode;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  isActive: boolean;
  isMinimized: boolean;
  onClick: () => void;
}

export default function Window({ id, title, children, onClose, onMinimize, isActive, isMinimized, onClick }: WindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  return (
    <motion.div
      drag={!isMaximized && typeof window !== 'undefined' && window.innerWidth >= 640}
      dragConstraints={{ 
        left: 0, 
        right: typeof window !== 'undefined' ? Math.max(0, window.innerWidth - 800) : 0, 
        top: 0, 
        bottom: typeof window !== 'undefined' ? Math.max(0, window.innerHeight - 500) : 0 
      }}
      dragElastic={0}
      dragMomentum={false}
      initial={{ scale: 0.92, opacity: 0, y: 24 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      animate={{ 
        scale: isMinimized ? 0.8 : 1, 
        opacity: isMinimized ? 0 : 1, 
        y: isMinimized ? 120 : 0,
        zIndex: isActive ? 50 : 10,
        ...(isMaximized ? { x: 0, y: 0 } : {}),
      }}
      style={{
        boxShadow: isActive
          ? '0 40px 90px -20px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.08)'
          : '0 24px 50px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)',
        pointerEvents: isMinimized ? "none" : "auto"
      }}
      exit={{ scale: 0.9, opacity: 0 }}
      onClick={onClick}
      className={`absolute flex flex-col bg-[#0e0e16]/80 backdrop-blur-2xl backdrop-saturate-150 overflow-hidden 
        ${isMaximized ? 'w-full h-[calc(100vh-2rem)] top-8 left-0 rounded-none' : 'w-full h-[calc(100%-6rem)] sm:w-[min(860px,calc(100vw-160px))] sm:h-[min(560px,calc(100vh-150px))] top-8 sm:top-12 left-0 sm:left-[max(5rem,calc(50vw-430px))] rounded-t-2xl sm:rounded-2xl'} 
        ${isActive ? '' : 'opacity-95'}`}
    >
      <div onDoubleClick={() => setIsMaximized(!isMaximized)} className="h-10 w-full shrink-0 bg-white/[0.04] flex items-center px-4 border-b border-white/[0.07] cursor-grab active:cursor-grabbing">
        <div className="flex gap-2 group/lights">
          <button
            onClick={(e) => { e.stopPropagation(); onClose(id); }}
            className="w-3 h-3 rounded-full bg-[#ff5f56] flex items-center justify-center shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]"
          >
            <X size={8} className="opacity-0 group-hover/lights:opacity-70 text-black" strokeWidth={3} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(id); }}
            className="w-3 h-3 rounded-full bg-[#ffbd2e] flex items-center justify-center shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]"
          >
            <Minus size={8} className="opacity-0 group-hover/lights:opacity-70 text-black" strokeWidth={3} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); setIsMaximized(!isMaximized); }}
            className="w-3 h-3 rounded-full bg-[#27c93f] flex items-center justify-center shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]"
          >
            <Maximize2 size={8} className="opacity-0 group-hover/lights:opacity-70 text-black" strokeWidth={3} />
          </button>
        </div>
        <div className="flex-1 text-center text-[12px] font-medium text-white/60 select-none truncate px-4 -ml-14">
          {title}
        </div>
      </div>
      <div className="flex-1 overflow-auto text-white p-4 custom-scrollbar">
        {children}
      </div>
    </motion.div>
  );
}
