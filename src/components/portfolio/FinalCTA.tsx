import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 relative bg-[#070709] border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-primary/10 blur-[140px]" />
      </div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="card-elevated p-12 md:p-16 border-white/10 relative overflow-hidden group"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono text-primary font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LET'S CREATE SOMETHING REMARKABLE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-foreground tracking-tight leading-tight mb-6 max-w-3xl mx-auto">
            Your next website could look like this.{" "}
            <span className="text-gradient-primary">Let's make it happen.</span>
          </h2>

          <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto mb-8 font-body leading-relaxed">
            Whether you need a high-impact creative portfolio, a full-scale MERN web application, or custom AI product integration, let's engineer it together.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-primary text-primary-foreground font-display font-bold text-sm md:text-base hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-xl shadow-primary/25 hover:scale-105"
              data-cursor="CONTACT"
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="mailto:afuaduis838@gmail.com"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-foreground font-display text-sm md:text-base font-semibold transition-all hover:scale-105"
            >
              afuaduis838@gmail.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
