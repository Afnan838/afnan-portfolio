import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Sparkles, Terminal, ShieldCheck, Lock, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import ThreePortraitHero from "./ThreePortraitHero";

export const Hero3DSection: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const goToAdmin = () => {
    navigate(user && isAdmin ? "/admin" : "/login");
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 md:py-32 overflow-hidden bg-[#070709]"
    >
      {/* Background Subtle Gradient & Grain */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Luxury Champagne Amber & Deep Sky Studio Orbs */}
        <div className="absolute top-1/4 left-1/6 w-[480px] h-[480px] rounded-full bg-amber-500/10 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] rounded-full bg-sky-600/10 blur-[140px]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-25" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* =========================================================
              LEFT COLUMN: TYPOGRAPHY, STATEMENTS & CTAS (7 COLS)
             ========================================================= */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-7 text-left">
            {/* Status & Availability Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-mono text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for opportunities</span>
                <span className="text-white/20">|</span>
                <span className="text-amber-400 font-semibold">DevOps • Full Stack • AI</span>
              </div>

              {/* Admin Access Quick Pill */}
              <button
                onClick={goToAdmin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-xs font-mono text-amber-300 transition-all hover:scale-105"
                title="Admin Access (Password: 1234)"
                data-cursor="Admin"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>{user && isAdmin ? "Admin: Mohammed Afnan" : "Admin Access"}</span>
              </button>
            </motion.div>

            {/* Main Name Heading with Staggered Entrance */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-display font-extrabold tracking-tight text-white leading-[1.05]">
                Mohammed <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500">
                  Afnan
                </span>
              </h1>
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-zinc-400">
                aka "Afu"
              </div>
            </motion.div>

            {/* Subtitle with DevOps Engineer Added */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-xl sm:text-2xl font-display font-semibold text-zinc-200 flex flex-wrap items-center gap-2">
                <span className="text-amber-400 font-bold">Full Stack Developer</span>
                <span className="text-white/20">•</span>
                <span className="text-sky-400 font-bold">DevOps Engineer</span>
                <span className="text-white/20">•</span>
                <span className="text-emerald-400 font-semibold">AI Specialist</span>
              </h2>
            </motion.div>

            {/* One-Line Value Statement */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-zinc-400 max-w-xl font-body leading-relaxed"
            >
              Architecting production-grade web applications, automated DevOps CI/CD pipelines, containerized Docker microservices, and intelligent AI experiences with 7.85 CGPA engineering rigor.
            </motion.p>

            {/* Action Buttons: View Projects & Download Resume */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={scrollToProjects}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-display font-bold text-sm transition-all flex items-center gap-2 shadow-xl shadow-amber-500/20 hover:scale-[1.03]"
                data-cursor="View"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="/Mohammed Afnan.cert.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-display font-semibold text-sm transition-all flex items-center gap-2 hover:scale-[1.03]"
                data-cursor="Resume"
              >
                <Download className="w-4 h-4 text-amber-400" />
                <span>Download Resume</span>
              </a>

              <button
                onClick={goToAdmin}
                className="px-4 py-3.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 font-mono text-xs transition-all flex items-center gap-2"
                data-cursor="Admin"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin Login</span>
              </button>
            </motion.div>

            {/* Quick Tech Badges including DevOps */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="pt-4 border-t border-white/5 flex flex-wrap items-center gap-2"
            >
              <span className="text-xs font-mono text-zinc-500 mr-2">TECH STACK:</span>
              {[
                "Docker",
                "CI/CD (GitHub Actions)",
                "Kubernetes Basics",
                "AWS / Cloud",
                "Linux / Bash",
                "React.js",
                "Node.js",
                "MongoDB",
                "Python / Vision",
              ].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5 text-[11px] font-mono text-zinc-400"
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </div>

          {/* =========================================================
              RIGHT COLUMN: 3D DEPTH MESH WITH 360° WEBGL ROTATION (5 COLS)
             ========================================================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-5 relative flex flex-col items-center justify-center"
          >
            {/* The 3D Depth Mesh with Native WebGL 360° Rotation */}
            <div className="w-full relative flex items-center justify-center">
              <ThreePortraitHero imageSrc="/afu-cutout.png" depthSrc="/afu-depth.png" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero3DSection;
