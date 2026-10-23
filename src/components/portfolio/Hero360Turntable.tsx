import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Compass, Eye, ShieldCheck, Mail, ArrowUpRight } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

export const Hero360Turntable: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);

  // Scroll synchronization
  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const progress = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);
      setScrollProgress(progress);
    };

    const onScroll = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Drag interaction
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStartX(e.clientX);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartX;
    setDragOffset((prev) => prev + deltaX * 0.4);
    setDragStartX(e.clientX);
  }, [isDragging, dragStartX]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Touch support
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setDragStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - dragStartX;
    setDragOffset((prev) => prev + deltaX * 0.5);
    setDragStartX(e.touches[0].clientX);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Compute normalized angle (0 to 360 deg)
  const totalAngle = (scrollProgress * 360 + dragOffset) % 360;
  const currentAngle = totalAngle < 0 ? totalAngle + 360 : totalAngle;

  // Determine stage label
  const getStageLabel = (deg: number) => {
    if (deg >= 337.5 || deg < 22.5) return "0° FRONT";
    if (deg >= 22.5 && deg < 67.5) return "45° 3/4 PROFILE";
    if (deg >= 67.5 && deg < 112.5) return "90° SIDE PROFILE";
    if (deg >= 112.5 && deg < 157.5) return "135° 3/4 BACK";
    if (deg >= 157.5 && deg < 202.5) return "180° BACK SILHOUETTE";
    if (deg >= 202.5 && deg < 247.5) return "225° 3/4 BACK";
    if (deg >= 247.5 && deg < 292.5) return "270° SIDE PROFILE";
    return "315° 3/4 FRONT";
  };

  // 3D Lighting & Opacity calculations
  const rad = (currentAngle * Math.PI) / 180;
  const isFront = currentAngle <= 90 || currentAngle >= 270;
  const frontRotation = currentAngle <= 90 ? currentAngle : currentAngle - 360;
  const backRotation = currentAngle - 180;

  // Rim light position based on rotation
  const lightX = 50 + Math.sin(rad) * 40;
  const lightIntensity = Math.abs(Math.sin(rad));

  return (
    <div
      ref={containerRef}
      id="home"
      className="relative w-full h-[280vh] bg-[#070709]"
    >
      {/* Sticky Hero Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Ambient Studio Lighting Gradients */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[140px] transition-all duration-300"
            style={{
              background: `radial-gradient(circle, rgba(217, 119, 6, ${0.08 + lightIntensity * 0.08}) 0%, rgba(245, 158, 11, 0.03) 50%, transparent 70%)`,
              transform: `translate(-50%, -50%) scale(${1 + Math.cos(rad) * 0.1})`,
            }}
          />
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[500px] blur-[160px] pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at ${lightX}% 50%, rgba(30, 58, 138, 0.12), transparent 70%)`,
            }}
          />
          {/* Subtle Studio Floor Grid */}
          <div className="absolute inset-0 bg-grid-pattern opacity-40 mix-blend-screen" />
        </div>

        {/* =========================================================================
            TURNTABLE CENTERPIECE: 75% - 85% VIEWPORT HEIGHT, PERFECTLY CENTERED
           ========================================================================= */}
        <div
          className="relative z-20 flex flex-col items-center justify-center select-none cursor-grab active:cursor-grabbing w-full max-w-4xl mx-auto h-full"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={() => setIsDragging(false)}
          data-cursor="DRAG 360°"
        >
          {/* 3D Turntable Scene Wrapper */}
          <div
            className="relative flex items-center justify-center w-full"
            style={{
              perspective: "1400px",
              height: "78vh",
              maxHeight: "750px",
            }}
          >
            {/* FRONT PERSPECTIVE (0° -> 90° and 270° -> 360°) */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateY(${frontRotation}deg)`,
                opacity: isFront ? 1 : 0,
                transition: isDragging ? "none" : "opacity 0.25s ease-out",
                visibility: isFront ? "visible" : "hidden",
              }}
            >
              <div className="relative h-full aspect-[3/4] max-h-[72vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                {/* Visual Front Image */}
                <img
                  src="/afu-cutout.png"
                  alt="Mohammed Afnan - Full Stack Developer"
                  className="w-full h-full object-contain object-top select-none pointer-events-none drop-shadow-[0_20px_40px_rgba(245,158,11,0.25)]"
                  draggable={false}
                />

                {/* Dynamic 3D Studio Specular Highlight */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-200"
                  style={{
                    background: `linear-gradient(${90 + frontRotation}deg, rgba(255, 255, 255, ${0.12 + Math.cos(rad) * 0.08}) 0%, transparent 40%, rgba(0, 0, 0, ${Math.abs(frontRotation) / 120}) 100%)`,
                  }}
                />

                {/* Subtle Luxury Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-60" />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
              </div>
            </motion.div>

            {/* BACK PERSPECTIVE SILHOUETTE (90° -> 270°) */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateY(${backRotation}deg)`,
                opacity: !isFront ? 1 : 0,
                transition: isDragging ? "none" : "opacity 0.25s ease-out",
                visibility: !isFront ? "visible" : "hidden",
              }}
            >
              <div className="relative h-full aspect-[3/4] max-h-[72vh] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0b0c10]">
                {/* Back Silhouette with Studio Rim-Lighting & Fabric Depth */}
                <div className="w-full h-full relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#141210] via-[#0b0a09] to-[#060608]">
                  {/* Subtle Studio Rim Glow */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(circle at ${100 - lightX}% 30%, rgba(245, 158, 11, 0.35) 0%, rgba(56, 189, 248, 0.15) 40%, transparent 75%)`,
                    }}
                  />

                  {/* Tailored Camel Suit Back Silhouette Graphic */}
                  <svg
                    viewBox="0 0 400 550"
                    className="w-full h-full object-cover opacity-85"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <defs>
                      <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#bfa07d" />
                        <stop offset="50%" stopColor="#8c6a46" />
                        <stop offset="100%" stopColor="#4a341e" />
                      </linearGradient>
                      <linearGradient id="rimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(245, 158, 11, 0.5)" />
                        <stop offset="15%" stopColor="transparent" />
                        <stop offset="85%" stopColor="transparent" />
                        <stop offset="100%" stopColor="rgba(56, 189, 248, 0.4)" />
                      </linearGradient>
                    </defs>

                    {/* Head / Hair Silhouette */}
                    <path
                      d="M 160 140 Q 200 115 240 140 Q 255 175 245 210 Q 200 225 155 210 Q 145 175 160 140 Z"
                      fill="#07090e"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1.5"
                    />
                    {/* Neck */}
                    <path d="M 180 205 L 180 235 L 220 235 L 220 205 Z" fill="#0f141c" />
                    {/* Suit Collar & Shoulders */}
                    <path
                      d="M 120 240 Q 200 230 280 240 L 350 340 L 330 550 L 70 550 L 50 340 Z"
                      fill="url(#suitGrad)"
                    />
                    {/* Center Seam of Suit Back */}
                    <line
                      x1="200"
                      y1="235"
                      x2="200"
                      y2="550"
                      stroke="rgba(255, 255, 255, 0.08)"
                      strokeWidth="1.5"
                    />
                    {/* Shoulder Seams */}
                    <path
                      d="M 175 235 Q 120 250 80 290"
                      stroke="rgba(255, 255, 255, 0.06)"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    <path
                      d="M 225 235 Q 280 250 320 290"
                      stroke="rgba(255, 255, 255, 0.06)"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    {/* Rim Highlight Overlay */}
                    <rect width="400" height="550" fill="url(#rimGrad)" />
                  </svg>

                  {/* Back Badge Overlay */}
                  <div className="absolute bottom-10 inset-x-0 text-center">
                    <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono tracking-widest text-primary/80 bg-primary/10 border border-primary/20 backdrop-blur-md">
                      360° PROFILE VIEW • 180°
                    </span>
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-60" />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
              </div>
            </motion.div>
          </div>

          {/* Luxury 3D Turntable Pedestal Base */}
          <div className="relative -mt-6 w-[340px] md:w-[480px] h-14 flex items-center justify-center pointer-events-none">
            {/* Elliptical Ring Base */}
            <div
              className="absolute inset-0 rounded-[100%] border border-primary/30 bg-gradient-to-b from-white/5 to-transparent shadow-glow"
              style={{
                transform: "rotateX(75deg)",
              }}
            />
            {/* Outer Subtle Scale Ring */}
            <div
              className="absolute inset-[-10px] rounded-[100%] border border-white/10 border-dashed"
              style={{
                transform: "rotateX(75deg)",
              }}
            />
            {/* Rotating Needle / Marker on Base */}
            <div
              className="absolute w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_hsl(38_92%_52%)] transition-all duration-75"
              style={{
                transform: `rotate(${currentAngle}deg) translateY(-24px)`,
              }}
            />
            {/* Real-time Angle & Stage Badge */}
            <div className="relative z-10 flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0d0e12]/90 border border-white/10 backdrop-blur-md text-[11px] font-mono text-muted-foreground shadow-lg">
              <Compass className="w-3.5 h-3.5 text-primary animate-spin" style={{ animationDuration: "12s" }} />
              <span className="text-foreground font-semibold tracking-wider">
                {Math.round(currentAngle)}°
              </span>
              <span className="text-white/20">|</span>
              <span className="text-primary font-medium">{getStageLabel(currentAngle)}</span>
            </div>
          </div>
        </div>

        {/* =========================================================================
            EDITORIAL FLOATING TYPOGRAPHY (SURROUNDING — NEVER COVERS THE FACE)
           ========================================================================= */}

        {/* Top Left Metadata */}
        <div className="absolute top-24 left-6 md:left-12 z-30 pointer-events-auto max-w-xs hidden sm:block">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary font-semibold mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            <span>Creative Full-Stack Developer</span>
          </div>
          <p className="text-xs font-mono text-muted-foreground">
            B.E. Computer Science & Design • VTU '26
          </p>
        </div>

        {/* Top Right Metadata */}
        <div className="absolute top-24 right-6 md:right-12 z-30 pointer-events-auto text-right max-w-xs hidden sm:block">
          <div className="text-xs font-mono uppercase tracking-widest text-foreground font-semibold mb-1">
            MOHAMMED AFNAN
          </div>
          <p className="text-xs font-mono text-muted-foreground flex items-center justify-end gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for Opportunities
          </p>
        </div>

        {/* Bottom Left: Editorial Statement & CTAs */}
        <div className="absolute bottom-10 left-6 md:left-12 z-30 pointer-events-auto max-w-sm md:max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-muted-foreground">
              <Sparkles className="w-3 h-3 text-primary" />
              <span>Full-Stack • AI • MERN</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold leading-tight text-foreground tracking-tight">
              Building digital experiences that people{" "}
              <span className="text-gradient-primary">remember.</span>
            </h1>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed hidden sm:block">
              Full-stack developer focused on premium web applications, AI-powered products, and modern digital architectures.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-display text-xs md:text-sm font-semibold hover:bg-primary/90 transition-all flex items-center gap-1.5 shadow-lg shadow-primary/20 hover:scale-[1.02]"
                data-cursor="VIEW"
              >
                View My Work
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-foreground font-display text-xs md:text-sm font-medium transition-all flex items-center gap-1.5 hover:scale-[1.02]"
                data-cursor="CONTACT"
              >
                Let's Talk
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Right: Quick Specs */}
        <div className="absolute bottom-10 right-6 md:right-12 z-30 pointer-events-auto hidden md:block text-right max-w-xs space-y-3">
          <div className="card-elevated p-4 text-left border-white/10">
            <div className="text-[10px] font-mono tracking-widest text-primary uppercase font-bold mb-1">
              Scroll-Linked 360° Studio
            </div>
            <p className="text-xs text-muted-foreground leading-normal">
              Scroll down to rotate forward, or drag horizontally on the subject to interact.
            </p>
          </div>
          <div className="flex items-center justify-end gap-2 text-xs font-mono text-muted-foreground">
            <span>MYSORE, KARNATAKA</span>
            <span>•</span>
            <span className="text-foreground">INDIA</span>
          </div>
        </div>

        {/* Center Bottom: SCROLL TO EXPLORE (Fades out when scrolling begins) */}
        <motion.div
          animate={{ opacity: scrollProgress < 0.08 ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground/90">
            Scroll To Explore 360°
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 rounded-full bg-primary" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero360Turntable;
