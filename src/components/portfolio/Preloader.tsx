import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Preload hero photo
    const img = new Image();
    img.src = "/profile-photo.jpg";

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoaded(true);
            setTimeout(onComplete, 600);
          }, 200);
          return 100;
        }
        // Accelerate as it progresses
        const increment = Math.max(1, Math.floor(Math.random() * 15) + 3);
        return Math.min(100, prev + increment);
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[99999] bg-[#070709] flex flex-col justify-between p-8 md:p-14 select-none"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-muted-foreground/80">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span>AFNAN / ARCHITECTURE</span>
            </div>
            <span>PORTFOLIO © 2026</span>
          </div>

          {/* Center Brand */}
          <div className="max-w-xl mx-auto w-full text-center space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground"
            >
              MOHAMMED <span className="text-gradient-primary">AFNAN</span>
            </motion.h1>
            <p className="text-xs md:text-sm font-mono tracking-widest uppercase text-muted-foreground">
              Loading 360° Interactive Experience...
            </p>

            {/* Minimal Progress Bar */}
            <div className="w-full bg-white/5 h-[2px] rounded-full overflow-hidden max-w-md mx-auto relative">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Bottom Info */}
          <div className="flex items-center justify-between text-xs font-mono tracking-widest text-muted-foreground/80">
            <span>FULL-STACK & AI ENGINEER</span>
            <span className="text-primary font-bold">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
