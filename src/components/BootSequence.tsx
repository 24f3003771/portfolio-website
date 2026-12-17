import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Power } from "lucide-react";
import { playBootChime, playClick, playBgAudio } from "../utils/audio";

interface BootSequenceProps {
  onComplete: () => void;
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [step, setStep] = useState<'power' | 'booting'>('power');
  const [progress, setProgress] = useState(0);

  const handlePowerClick = () => {
    playBootChime();
    playClick();
    setStep('booting');
  };

  useEffect(() => {
    if (step === 'booting') {
      const duration = 2500; // 2.5 seconds boot
      const intervalTime = 20;
      const steps = duration / intervalTime;
      let currentStep = 0;
      
      const timer = setInterval(() => {
        currentStep++;
        setProgress(Math.min((currentStep / steps) * 100, 100));
        
        if (currentStep >= steps) {
          clearInterval(timer);
          setTimeout(() => {
            playBgAudio(); // Start ambient audio right after boot chime finishes
            onComplete();
          }, 400); // slight pause after 100%
        }
      }, intervalTime);
      
      return () => clearInterval(timer);
    }
  }, [step, onComplete]);

  return (
    <AnimatePresence>
      <motion.div 
        key="boot-sequence"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-[9999] bg-[#07070c] flex flex-col items-center justify-center overflow-hidden"
      >
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="aurora-blob aurora-a" style={{ opacity: 0.35 }} />
          <div className="aurora-blob aurora-b" style={{ opacity: 0.35 }} />
          <div className="wallpaper-grain" />
        </div>
        <AnimatePresence mode="wait">
          {step === 'power' && (
            <motion.div
              key="power-btn"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
              className="relative flex flex-col items-center justify-center cursor-pointer group"
              onClick={handlePowerClick}
            >
              <p className="mb-10 text-center px-6">
                <span className="block text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-white">
                  Ishaan <span className="font-display italic font-normal text-gradient pr-1">Jha</span>
                </span>
                <span className="block mt-3 text-sm text-white/50 leading-relaxed">SME Ecosystem @ Wadhwani Foundation<span className="hidden sm:inline"> · </span><br className="sm:hidden" />IIM Bangalore × IIT Madras</span>
              </p>
              <div className="w-20 h-20 rounded-full glass-dark flex items-center justify-center group-hover:bg-white/10 group-hover:shadow-[0_0_40px_rgba(167,139,250,0.45)] group-hover:scale-105 transition-all duration-300">
                <Power size={34} className="text-white/60 group-hover:text-white transition-colors duration-300" />
              </div>
              <motion.span 
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="mt-6 text-white/50 text-sm tracking-widest uppercase font-medium"
              >
                Tap to enter
              </motion.span>
            </motion.div>
          )}

          {step === 'booting' && (
            <motion.div
              key="booting-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center w-full max-w-xs"
            >
              {/* Custom Logo instead of Apple */}
              <div className="mb-14 text-7xl font-display italic text-gradient pr-2">IJ</div>
              
              {/* Progress Bar */}
              <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-white rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1, ease: "linear" }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
