import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Layers, Cpu, Globe, Rocket, Check, ArrowUpRight, Zap, ShieldCheck } from "lucide-react";

interface Service {
  number: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
}

const services: Service[] = [
  {
    number: "01",
    title: "Premium Portfolio & Creative Websites",
    tagline: "High-impact editorial portfolios & interactive agency showcases",
    description:
      "Bespoke web experiences featuring smooth 360° scroll turntable interactions, custom magnetic cursors, luxury typography, and fluid Framer Motion animations that make an unforgettable impression.",
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "3D Canvas", "Framer Motion", "Vercel"],
  },
  {
    number: "02",
    title: "Full-Stack Web Applications (MERN)",
    tagline: "End-to-end production web platforms engineered for scale",
    description:
      "Modern, full-stack applications built with React, Node.js, Express, and MongoDB. Secure JWT authentication, real-time database reactivity, modular state management, and accessible UI components.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT Auth"],
  },
  {
    number: "03",
    title: "AI-Powered Products & ML Integration",
    tagline: "Transforming intelligence models into intuitive web interfaces",
    description:
      "Integrating cutting-edge computer vision, medical image segmentation pipelines, speech recognition, and generative AI APIs into seamless customer-facing web applications.",
    technologies: ["TensorFlow", "DeepLabV3", "OpenCV", "Speech Recognition", "Generative AI", "Python"],
  },
  {
    number: "04",
    title: "High-Performance REST APIs & Backends",
    tagline: "Resilient server architectures, data schemas & microservices",
    description:
      "Architecting clean, documented RESTful APIs with strict validation, database normalization, relational/NoSQL indexing, and robust error-handling pipelines for high-traffic endpoints.",
    technologies: ["Node.js", "Express.js", "MongoDB", "MySQL", "Postman", "CRUD Architecture"],
  },
  {
    number: "05",
    title: "Robotic Process Automation & Scraping",
    tagline: "Automating manual browser routines & executive data pipelines",
    description:
      "Enterprise UiPath unattended bot workflows and Python automation scripts that scrape unstructured web data, extract key entities, and generate structured executive reports automatically.",
    technologies: ["UiPath RPA", "Python", "Web Scraping", "NLP Summarization", "Task Automation"],
  },
  {
    number: "06",
    title: "Performance Optimization & Cloud Deployment",
    tagline: "Sub-second load times, technical SEO & edge infrastructure",
    description:
      "Auditing and upgrading existing websites for Core Web Vitals, zero layout shift, GPU-accelerated transitions, semantic accessibility, and frictionless CI/CD deployments on Vercel.",
    technologies: ["Vite", "Vercel", "Lighthouse", "SEO Metadata", "Asset Compression", "Web Vitals"],
  },
];

const whyWorkWithMe = [
  {
    title: "Design + Development",
    desc: "Bridging modern aesthetic sensitivity with rigorous computer science architecture.",
  },
  {
    title: "Built Around Your Vision",
    desc: "Every line of code and interaction is tailored to your brand, business goals, and users.",
  },
  {
    title: "Responsive by Default",
    desc: "Pixel-perfect fluid precision across mobile smartphones, iPads, laptops, and ultra-wide screens.",
  },
  {
    title: "Performance Focused",
    desc: "Sub-second page speeds, zero scroll jank, and lightweight GPU-accelerated transforms.",
  },
  {
    title: "Interactive When It Matters",
    desc: "Purposeful motion and 3D visual storytelling that elevates engagement without overwhelming.",
  },
  {
    title: "First-Impression Power",
    desc: "Engineered from the ground up to captivate recruiters, stakeholders, and high-value clients.",
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-28 relative bg-[#070709] border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>05 // Client Solutions</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground tracking-tight">
              Let's build something <br />
              <span className="text-gradient-primary">worth remembering.</span>
            </h2>
          </div>

          <p className="text-sm md:text-base text-muted-foreground max-w-md font-body leading-relaxed">
            Tailored engineering capabilities delivering luxury websites, full-stack enterprise web platforms, and production AI integrations.
          </p>
        </div>

        {/* Services Grid (6 Services) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {services.map((service, idx) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="card-elevated p-8 border-white/10 flex flex-col justify-between hover:border-primary/40 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-display font-bold text-primary/40 group-hover:text-primary transition-colors font-mono">
                    {service.number}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:bg-primary/10 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs font-mono text-primary/80 mb-4">
                  {service.tagline}
                </p>

                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-6 font-body">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                {service.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-muted-foreground group-hover:text-foreground/80 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section 17: WHY WORK WITH ME */}
        <div className="pt-16 border-t border-white/10">
          <div className="mb-12">
            <span className="text-xs font-mono tracking-widest text-primary uppercase block mb-2">
              Values & Philosophy
            </span>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Why Work With Me
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyWorkWithMe.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all"
              >
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <Check className="w-4 h-4 stroke-[3]" />
                  <h4 className="font-display font-bold text-base text-foreground">
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed pl-6">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
