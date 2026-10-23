import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Code2, GraduationCap, Briefcase, Award, Sparkles, CheckCircle2 } from "lucide-react";

const stats = [
  { value: "400+", label: "LeetCode & Coding Problems", desc: "Data structures & algorithmic problem solving" },
  { value: "7.85", label: "Academic CGPA", desc: "B.E. Computer Science and Design (VTU)" },
  { value: "2", label: "Software Internships", desc: "MERN Stack + AI Track Industry Exposure" },
  { value: "6+", label: "Production & AI Projects", desc: "Full-stack, computer vision & automation" },
  { value: "10+", label: "Professional Certifications", desc: "UiPath, ReactJS, Python OOP, Cloud Admin" },
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 relative bg-[#070709]" ref={ref}>
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>01 // About & Vision</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground tracking-tight">
            More than a <span className="text-gradient-primary">developer.</span>
          </h2>
        </motion.div>

        {/* Editorial Two-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Editorial Text (Left 7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-2xl md:text-3xl font-display font-medium text-foreground leading-snug">
              I build digital experiences that combine{" "}
              <span className="text-white underline decoration-primary/60 underline-offset-4">engineering</span>,{" "}
              <span className="text-white underline decoration-accent/60 underline-offset-4">DevOps systems</span>, and{" "}
              <span className="text-white underline decoration-gold/60 underline-offset-4">interaction</span>.
            </p>

            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              Graduating with a Bachelor of Engineering in <strong className="text-foreground font-semibold">Computer Science and Design (2026)</strong> from ATME College of Engineering, Mysore, I bring a versatile technical profile: the algorithmic rigor of a full-stack developer, the operational reliability of a DevOps engineer, and the spatial, interaction-first sensibility of a modern digital creator.
            </p>

            <p className="text-muted-foreground leading-relaxed text-base">
              Over two rigorous industry internships in Bengaluru — as a <strong className="text-foreground">MERN Stack Developer Intern at Hostup Cloud Technologies</strong> and an <strong className="text-foreground">AI Track Developer Intern at Chalukya Technologies</strong> — I built production-ready web platforms, architected resilient REST APIs, automated containerized CI/CD deployments, and integrated advanced machine learning pipelines spanning cardiac MRI segmentation, real-time facial analytics, and enterprise RPA automation.
            </p>

            {/* Core Competencies Quick Grid */}
            <div className="grid sm:grid-cols-2 gap-3 pt-4">
              {[
                "Full-Stack Web Development (MERN)",
                "DevOps & CI/CD Pipelines (Docker, GitHub Actions)",
                "Cloud Deployment & Linux Systems",
                "AI-Powered Products & LLM Integrations",
                "Computer Vision & Medical Imaging",
                "Robotic Process Automation (UiPath)",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-foreground/90">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Quick Metadata Badges */}
            <div className="flex flex-wrap gap-3 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>Mysore, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-muted-foreground">
                <GraduationCap className="w-3.5 h-3.5 text-primary" />
                <span>ATME College of Engineering (VTU)</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-muted-foreground">
                <Briefcase className="w-3.5 h-3.5 text-primary" />
                <span>Available for Full-time Roles</span>
              </div>
            </div>
          </motion.div>

          {/* Key Stats Cards (Right 5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="card-elevated p-6 border-white/10 hover:border-primary/40 transition-all duration-300 group"
              >
                <div className="flex items-baseline justify-between mb-1">
                  <div className="text-3xl md:text-4xl font-display font-bold text-gradient-primary group-hover:scale-105 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <Award className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <div className="text-sm font-semibold text-foreground mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-muted-foreground font-mono">
                  {stat.desc}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
