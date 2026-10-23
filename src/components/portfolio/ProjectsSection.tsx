import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Sparkles, Layers, Cpu, Database, Eye } from "lucide-react";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "Full-Stack" | "AI & Computer Vision" | "Automation & RPA" | "Creative Engineering";
  summary: string;
  details: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  accent: string;
}

const projects: Project[] = [
  {
    id: "cooking-assistant",
    title: "Voice-Assisted Smart Cooking Platform",
    subtitle: "Hands-Free Culinary Guidance via Real-Time Speech Recognition",
    category: "Full-Stack",
    summary:
      "A voice-enabled interactive web application allowing users to navigate recipes, trigger cooking timers, and control ingredient measurements entirely hands-free during kitchen preparation.",
    details: [
      "Engineered full-stack architecture with React.js, Node.js, Express.js, and MongoDB.",
      "Integrated browser-native Speech Recognition API with natural voice parsing and hotword detection.",
      "Implemented secure JWT authentication and database-driven culinary catalog with real-time state management.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Web Speech API", "JWT", "Tailwind CSS"],
    githubUrl: "https://github.com/Afnan838/spoken-spoons.git",
    liveUrl: "https://spoken-spoons.vercel.app",
    featured: true,
    accent: "from-amber-500/20 to-orange-500/10",
  },
  {
    id: "appointment-system",
    title: "Cloud-Based Appointment Management System",
    subtitle: "Scalable Scheduling & Lifecycle Tracking Platform",
    category: "Full-Stack",
    summary:
      "Enterprise-ready cloud platform designed to streamline doctor, clinic, and client booking workflows with automated status tracking, role-based access control, and low-latency scheduling APIs.",
    details: [
      "Architected clean REST APIs in Node.js/Express for high-concurrency slot booking and cancellation lifecycles.",
      "Designed normalized MongoDB database schemas optimizing queries for doctor availability and conflict prevention.",
      "Built responsive, accessible React dashboard with instant confirmation feedback and administrative controls.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Cloud Architecture"],
    githubUrl: "https://github.com/Afnan838",
    featured: true,
    accent: "from-blue-500/20 to-cyan-500/10",
  },
  {
    id: "mri-segmentation",
    title: "Cardio Myocardium MRI Image Segmentation",
    subtitle: "Deep Learning Medical Imaging Pipeline for Early Anomaly Detection",
    category: "AI & Computer Vision",
    summary:
      "Final year engineering major project automating myocardium boundary segmentation from cardiac MRI scans to aid clinical specialists in rapid cardiovascular diagnostics.",
    details: [
      "Trained and evaluated DeepLabV3 semantic segmentation architecture backed by ResNet feature extractors.",
      "Preprocessed high-resolution DICOM and NIfTI medical scans with custom augmentation and contrast normalization in OpenCV.",
      "Achieved high Dice similarity coefficient benchmarks across multi-phase ventricular contours.",
    ],
    tech: ["Python", "TensorFlow", "DeepLabV3", "ResNet", "OpenCV", "Medical Imaging", "NumPy"],
    githubUrl: "https://github.com/Afnan838",
    featured: true,
    accent: "from-rose-500/20 to-purple-500/10",
  },
  {
    id: "rpa-summarizer",
    title: "RPA-Based Intelligent Web Data Summarization",
    subtitle: "End-to-End Robotic Process Automation & NLP Pipeline",
    category: "Automation & RPA",
    summary:
      "Intelligent enterprise workflow automation removing repetitive human browser interactions by extracting live unstructured web pages and transforming them into structured executive briefs.",
    details: [
      "Designed and deployed robust UiPath unattended bots executing scheduled scraping and headless browser manipulation.",
      "Constructed Python NLP parsing microservices converting raw HTML/text into structured executive summaries.",
      "Decreased manual content aggregation time by over 80% while preserving extraction accuracy.",
    ],
    tech: ["UiPath", "Python", "Robotic Process Automation", "Web Scraping", "NLP Pipelines"],
    githubUrl: "https://github.com/Afnan838",
    featured: false,
    accent: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: "cv-facial-analysis",
    title: "Computer Vision Facial Analysis & Video Processing",
    subtitle: "Real-Time Facial Landmark Detection & Morphing Pipeline",
    category: "AI & Computer Vision",
    summary:
      "High-frame-rate computer vision system performing continuous 68-point facial landmark estimation, pose alignment, and deep learning video morphing with minimal latency.",
    details: [
      "Implemented real-time facial landmark detection using OpenCV and deep convolutional neural networks.",
      "Engineered automated Delaunay triangulation and affine warping pipelines for seamless face swap and video generation.",
      "Optimized matrix operations with NumPy and multi-threading for live webcam video streams.",
    ],
    tech: ["Python", "OpenCV", "Deep Learning", "Facial Landmarks", "Video Processing"],
    githubUrl: "https://github.com/Afnan838",
    featured: false,
    accent: "from-violet-500/20 to-indigo-500/10",
  },
  {
    id: "portfolio-360",
    title: "Developer Portfolio & 360° Interactive Platform",
    subtitle: "Luxury Editorial Portfolio with Scroll-Linked 360° Studio",
    category: "Creative Engineering",
    summary:
      "A flagship creative portfolio built with modern WebGL-inspired canvas 3D turntable synchronization, custom magnetic cursor, and performance-first responsive architecture.",
    details: [
      "Synchronized 360-degree subject rotation with scroll progression using requestAnimationFrame and 3D transforms.",
      "Engineered accessible, dark luxury design system with generous whitespace, hairline borders, and glassmorphism.",
      "Achieved sub-second load times and zero layout shifts on Vercel edge deployment.",
    ],
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Vite", "Framer Motion", "Vercel"],
    githubUrl: "https://github.com/Afnan838",
    liveUrl: "https://afnan-s-dev-hub.vercel.app",
    featured: true,
    accent: "from-amber-500/20 to-yellow-500/10",
  },
];

const categories = ["All", "Full-Stack", "AI & Computer Vision", "Automation & RPA", "Creative Engineering"] as const;

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-28 relative bg-[#070709] border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>02 // Selected Works</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground tracking-tight">
              Featured <span className="text-gradient-primary">Engineering</span>
            </h2>
          </div>

          <p className="text-sm md:text-base text-muted-foreground max-w-md font-body leading-relaxed">
            Large-scale full-stack platforms, computer vision pipelines, and intelligent automation built with engineering discipline.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-16 pb-2 border-b border-white/10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-mono tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20"
                  : "bg-white/5 text-muted-foreground hover:text-foreground hover:bg-white/10 border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Project Showcase List */}
        <div className="space-y-16">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="card-elevated p-8 md:p-12 border-white/10 relative overflow-hidden group hover:border-white/20 transition-all duration-500"
              data-cursor="VIEW"
            >
              {/* Subtle Ambient Background Gradient */}
              <div
                className={`absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br ${project.accent} blur-[120px] pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity duration-700`}
              />

              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">
                {/* Left Meta & Title (7 cols) */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono tracking-widest text-primary uppercase font-bold px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      // 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-4xl font-display font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-sm font-mono text-primary/80">
                    {project.subtitle}
                  </p>

                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed pt-2">
                    {project.summary}
                  </p>

                  <ul className="space-y-2 pt-2 text-xs md:text-sm text-foreground/80 font-body">
                    {project.details.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Pill List */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Interactive CTAs & Preview Card (5 cols) */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 pt-4 lg:pt-0">
                  <div className="rounded-xl border border-white/10 bg-[#090a0e] p-6 relative overflow-hidden group-hover:border-primary/30 transition-all duration-300">
                    <div className="flex items-center justify-between text-xs font-mono text-muted-foreground mb-4">
                      <span>PROJECT METRICS</span>
                      <Cpu className="w-4 h-4 text-primary" />
                    </div>
                    <div className="space-y-3 text-xs font-mono text-foreground/90">
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-muted-foreground">Status</span>
                        <span className="text-emerald-400 font-semibold">Production / Completed</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-muted-foreground">Architecture</span>
                        <span>Full-Stack / Microservices</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-muted-foreground">Repository</span>
                        <span>Verified Public Code</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs md:text-sm font-mono text-foreground font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 px-4 rounded-xl bg-primary text-primary-foreground text-xs md:text-sm font-mono font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]"
                      >
                        <span>View Live</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
