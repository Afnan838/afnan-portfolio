import React from "react";
import { Github, Linkedin, Mail, Phone, ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 bg-[#050507] border-t border-white/5 relative z-20 select-none">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Brand Monogram */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center font-display font-black text-xs text-primary">
              MA
            </div>
            <div>
              <span className="font-display font-bold text-sm text-foreground block">
                Mohammed Afnan
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">
                Full-Stack, DevOps & AI Engineer
              </span>
            </div>
          </div>

          {/* Center: Philosophy & Admin Link */}
          <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground/80 text-center">
            <span>Built with curiosity + code</span>
            <span className="text-white/20">•</span>
            <a
              href="/login"
              className="text-amber-400/80 hover:text-amber-300 transition-colors flex items-center gap-1 hover:underline"
            >
              <span>Admin Access</span>
            </a>
          </div>

          {/* Right: Copyright & Socials */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Afnan838"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/mohammed-afnan-080860247"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:afuaduis838@gmail.com"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <span className="text-xs font-mono text-muted-foreground/80">
              © 2026
            </span>

            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-all ml-2"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
