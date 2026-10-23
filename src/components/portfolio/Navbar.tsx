import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setIsOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 150);
  };

  const goToAdmin = () => {
    setIsOpen(false);
    navigate(user ? "/admin" : "/login");
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#070709]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3.5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          {/* Brand Monogram */}
          <button
            onClick={() => scrollTo("#home")}
            className="flex items-center gap-3 group text-left"
            data-cursor="HOME"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/30 flex items-center justify-center font-display font-black text-sm text-primary group-hover:scale-105 group-hover:border-primary transition-all duration-300 shadow-glow">
              MA
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-sm tracking-tight text-foreground block group-hover:text-primary transition-colors">
                MOHAMMED AFNAN
              </span>
              <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Full Stack & DevOps Engineer
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-xs font-mono tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-200 relative group py-1"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-primary group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={goToAdmin}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
                user
                  ? "border border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 shadow-sm shadow-amber-500/20"
                  : "border border-white/10 text-zinc-300 hover:text-amber-300 hover:bg-white/5"
              }`}
              data-cursor="Admin"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>{user ? "Admin Console" : "Admin Access"}</span>
            </button>

            <button
              onClick={() => scrollTo("#contact")}
              className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-mono font-bold uppercase tracking-wider hover:bg-primary/90 transition-all flex items-center gap-1.5 shadow-md shadow-primary/20 hover:scale-105"
              data-cursor="CONTACT"
            >
              <span>Let's Work Together</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#070709] flex flex-col justify-between p-8 pt-28 md:hidden"
          >
            <div className="space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-primary uppercase block mb-4">
                Navigation Index
              </span>
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => scrollTo(link.href)}
                  className="w-full text-left font-display font-bold text-3xl text-foreground hover:text-primary transition-colors py-2 flex items-center justify-between border-b border-white/5"
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-mono text-muted-foreground">0{idx + 1}</span>
                </motion.button>
              ))}
            </div>

            <div className="space-y-4 pt-6">
              <button
                onClick={() => scrollTo("#contact")}
                className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-display font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
              >
                <span>Let's Work Together</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={goToAdmin}
                className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-muted-foreground text-xs font-mono flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>Admin Portal</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
