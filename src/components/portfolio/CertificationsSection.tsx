import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2, ShieldCheck, Sparkles, ExternalLink } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  year: string;
  category: "Automation" | "Frontend & Backend" | "AI & Cloud" | "Methodologies";
  badgeColor: string;
}

const certifications: Certification[] = [
  {
    title: "ReactJS Certification",
    issuer: "Certified Web Engineering",
    year: "2025",
    category: "Frontend & Backend",
    badgeColor: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  },
  {
    title: "Agentic Automation Developer Associate",
    issuer: "UiPath Academy",
    year: "2025",
    category: "Automation",
    badgeColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  },
  {
    title: "Automation Business Analyst Professional",
    issuer: "UiPath Academy",
    year: "2026",
    category: "Automation",
    badgeColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  },
  {
    title: "Cloud Administrator",
    issuer: "UiPath Academy",
    year: "2026",
    category: "AI & Cloud",
    badgeColor: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  },
  {
    title: "Object-Oriented Programming (OOP) using Python",
    issuer: "Professional Python Academy",
    year: "2025",
    category: "Frontend & Backend",
    badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  },
  {
    title: "Introduction to H2O using Python",
    issuer: "AI & Machine Learning Series",
    year: "2025",
    category: "AI & Cloud",
    badgeColor: "text-purple-400 bg-purple-400/10 border-purple-400/20",
  },
  {
    title: "Power BI Workshop",
    issuer: "Business Intelligence & Data Analytics",
    year: "2025",
    category: "AI & Cloud",
    badgeColor: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  },
  {
    title: "Java Programming Fundamentals",
    issuer: "Core Engineering Series",
    year: "2024",
    category: "Frontend & Backend",
    badgeColor: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  },
  {
    title: "Programming in C",
    issuer: "Systems & Memory Architecture",
    year: "2025",
    category: "Frontend & Backend",
    badgeColor: "text-sky-400 bg-sky-400/10 border-sky-400/20",
  },
  {
    title: "Agile Scrum in Practice",
    issuer: "Agile Leadership Institute",
    year: "2024",
    category: "Methodologies",
    badgeColor: "text-rose-400 bg-rose-400/10 border-rose-400/20",
  },
  {
    title: "Internet of Things (IoT)",
    issuer: "Hardware & Connected Systems",
    year: "2025",
    category: "AI & Cloud",
    badgeColor: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20",
  },
];

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="py-28 relative bg-[#070709] border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>06 // Verified Credentials</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground tracking-tight">
              Certifications & <span className="text-gradient-primary">Badges</span>
            </h2>
          </div>

          <p className="text-sm md:text-base text-muted-foreground max-w-md font-body leading-relaxed">
            11+ industry certifications across robotic process automation, cloud administration, machine learning, and full-stack software development.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="card-elevated p-6 border-white/10 hover:border-primary/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[10px] font-mono tracking-widest uppercase font-bold px-2 py-0.5 rounded border ${cert.badgeColor}`}
                  >
                    {cert.category}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {cert.year}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-foreground group-hover:text-primary transition-colors leading-snug mb-2">
                  {cert.title}
                </h3>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-mono">{cert.issuer}</span>
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
