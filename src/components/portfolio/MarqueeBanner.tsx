import React from "react";
import { motion } from "framer-motion";

const items = [
  "FULL-STACK DEVELOPMENT",
  "AI PRODUCTS & COMPUTER VISION",
  "MERN STACK ARCHITECTURE",
  "INTERACTIVE 360° EXPERIENCES",
  "SYSTEM ARCHITECTURE",
  "INTELLIGENT RPA AUTOMATION",
  "CLOUD DEPLOYMENT & VERCEL",
  "CREATIVE ENGINEERING",
];

export const MarqueeBanner: React.FC = () => {
  return (
    <div className="w-full overflow-hidden border-y border-white/10 bg-[#090a0e] py-4 select-none relative z-20">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 32, ease: "linear" }}
          className="flex items-center gap-8 text-xs md:text-sm font-mono tracking-[0.25em] text-muted-foreground uppercase"
        >
          {[...items, ...items, ...items].map((text, i) => (
            <div key={i} className="flex items-center gap-8 shrink-0">
              <span className="hover:text-primary transition-colors duration-300">
                {text}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default MarqueeBanner;
