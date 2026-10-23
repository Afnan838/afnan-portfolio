import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Terminal, Cpu, Database, Wrench, Shield, Check } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  description: string;
  skills: { name: string; highlight?: boolean; experience: string }[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Full-Stack & Frontend",
    icon: Code2,
    description: "Modern component-driven web architectures with responsive execution and state isolation.",
    skills: [
      { name: "React.js", highlight: true, experience: "Core Expertise" },
      { name: "TypeScript", highlight: true, experience: "Type-Safe Systems" },
      { name: "JavaScript (ES6+)", highlight: true, experience: "Advanced DOM/Async" },
      { name: "Tailwind CSS", highlight: true, experience: "Utility Design" },
      { name: "HTML5 / Semantic Web", highlight: false, experience: "Accessible Markup" },
      { name: "CSS3 / Animations", highlight: false, experience: "3D & Transitions" },
      { name: "Bootstrap 5", highlight: false, experience: "Responsive Grid" },
    ],
  },
  {
    title: "Backend & Systems",
    icon: Terminal,
    description: "High-throughput server environments, authenticated RESTful endpoints, and business logic.",
    skills: [
      { name: "Node.js", highlight: true, experience: "Event-Driven Server" },
      { name: "Express.js", highlight: true, experience: "REST API Microservices" },
      { name: "REST APIs & Endpoints", highlight: true, experience: "Architecture & Spec" },
      { name: "JWT Authentication", highlight: true, experience: "Secure Token Systems" },
      { name: "Python", highlight: true, experience: "Backend & ML Scripts" },
      { name: "Java", highlight: false, experience: "OOP & Fundamentals" },
      { name: "C / C++", highlight: false, experience: "Memory & Data Structures" },
    ],
  },
  {
    title: "Databases & Architecture",
    icon: Database,
    description: "Relational and non-relational database design, query optimization, and schema modeling.",
    skills: [
      { name: "MongoDB", highlight: true, experience: "NoSQL & Aggregations" },
      { name: "MySQL / SQL", highlight: true, experience: "Relational Queries & CRUD" },
      { name: "Database Schema Design", highlight: true, experience: "Normalization & Indexing" },
      { name: "CRUD Operations", highlight: false, experience: "Optimized Transactions" },
      { name: "Data Extraction & Pipelines", highlight: false, experience: "ETL & Structuring" },
    ],
  },
  {
    title: "AI, Vision & Automation",
    icon: Cpu,
    description: "Computer vision models, convolutional feature extractors, and intelligent RPA bots.",
    skills: [
      { name: "TensorFlow & Keras", highlight: true, experience: "Neural Models" },
      { name: "DeepLabV3 & ResNet", highlight: true, experience: "Semantic Segmentation" },
      { name: "OpenCV", highlight: true, experience: "Computer Vision & Filters" },
      { name: "Generative AI & LLMs", highlight: true, experience: "Prompt & API Pipelines" },
      { name: "UiPath RPA", highlight: true, experience: "Certified Agentic Automation" },
      { name: "Robotic Process Automation", highlight: false, experience: "Browser & Web Tasks" },
    ],
  },
  {
    title: "DevOps & Cloud Infrastructure",
    icon: Wrench,
    description: "Containerization, automated CI/CD pipelines, cloud infrastructure, and Linux server orchestration.",
    skills: [
      { name: "Docker", highlight: true, experience: "Containers & Compose" },
      { name: "CI/CD (GitHub Actions)", highlight: true, experience: "Automated Deployments" },
      { name: "Kubernetes (K8s)", highlight: true, experience: "Cluster Orchestration Basics" },
      { name: "AWS & Cloud Services", highlight: true, experience: "EC2, S3, IAM & Cloud" },
      { name: "Linux & Bash Scripting", highlight: true, experience: "System Administration" },
      { name: "Nginx & Reverse Proxies", highlight: false, experience: "Load Balancing & SSL" },
      { name: "Git & GitOps", highlight: false, experience: "Version Control & Workflows" },
      { name: "Vercel Edge Deployment", highlight: false, experience: "Global CDN & Edge" },
    ],
  },
  {
    title: "Core Computer Science",
    icon: Shield,
    description: "Rigorous academic foundations powering scalable algorithms and reliable architectures.",
    skills: [
      { name: "Data Structures & Algorithms", highlight: true, experience: "400+ Problems Solved" },
      { name: "Object-Oriented Programming (OOP)", highlight: true, experience: "Python & Java" },
      { name: "Database Management Systems (DBMS)", highlight: false, experience: "Relational Theory" },
      { name: "Operating Systems & Networking", highlight: false, experience: "Protocols & Threads" },
    ],
  },
];

export const SkillsSection: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="py-28 relative bg-[#070709] border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase mb-3">
              <Terminal className="w-3.5 h-3.5" />
              <span>03 // Technical Stack</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground tracking-tight">
              Interactive <span className="text-gradient-primary">Typography</span>
            </h2>
          </div>

          <p className="text-sm md:text-base text-muted-foreground max-w-md font-body leading-relaxed">
            A comprehensive overview of production technologies, computer vision frameworks, and system foundations mastered through industry and research.
          </p>
        </div>

        {/* Skills Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-elevated p-6 md:p-8 border-white/10 flex flex-col justify-between hover:border-primary/40 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                        {cat.title}
                      </h3>
                      <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">
                        {cat.skills.length} TECHNOLOGIES
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground font-body leading-relaxed mb-6">
                    {cat.description}
                  </p>

                  {/* Interactive Typography Cloud */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <button
                        key={skill.name}
                        onClick={() =>
                          setSelectedSkill(selectedSkill === skill.name ? null : skill.name)
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wide transition-all duration-200 text-left flex items-center gap-1.5 ${
                          selectedSkill === skill.name
                            ? "bg-primary text-primary-foreground font-bold shadow-md shadow-primary/30"
                            : skill.highlight
                            ? "bg-white/10 text-foreground hover:bg-white/20 border border-white/10"
                            : "bg-white/5 text-muted-foreground hover:text-foreground hover:bg-white/10 border border-white/5"
                        }`}
                      >
                        {skill.highlight && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                        <span>{skill.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Selected Skill Live Detail Banner */}
                {selectedSkill && cat.skills.some((s) => s.name === selectedSkill) && (
                  <div className="mt-6 pt-4 border-t border-white/10 text-xs font-mono text-primary flex items-center justify-between">
                    <span>Proficiency Level:</span>
                    <span className="font-bold text-foreground">
                      {cat.skills.find((s) => s.name === selectedSkill)?.experience}
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
