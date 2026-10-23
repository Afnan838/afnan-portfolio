import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, Building2 } from "lucide-react";

interface TimelineItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "internship" | "education";
  summary: string;
  responsibilities: string[];
  tags: string[];
}

const experienceData: TimelineItem[] = [
  {
    role: "MERN Stack Developer Intern",
    organization: "Hostup Cloud Technologies Pvt. Ltd.",
    location: "Bengaluru, India",
    period: "Feb 2026 – May 2026",
    type: "internship",
    summary:
      "Developed full-stack web applications for live client requirements using MongoDB, Express.js, React.js, and Node.js in an Agile sprint-driven environment.",
    responsibilities: [
      "Designed and integrated high-throughput REST APIs connecting Node.js/Express.js backend services to React.js frontend applications.",
      "Implemented normalized MongoDB database schemas, indexing, and secure user authentication with JWT.",
      "Applied Git version control, continuous debugging, integration testing, and performance optimization for on-schedule sprint delivery.",
      "Collaborated with cross-functional engineers to support cloud deployment workflows and staging verifications.",
    ],
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "JWT", "Git", "Agile"],
  },
  {
    role: "Full Stack Developer Intern (AI Track)",
    organization: "Chalukya Technologies Pvt. Ltd.",
    location: "Bengaluru, India",
    period: "Jan 2026 – Apr 2026",
    type: "internship",
    summary:
      "Built and evaluated AI-based solutions in Python for multiple production use cases, focused on Machine Learning and Generative AI applications.",
    responsibilities: [
      "Applied data-driven methodologies in cross-functional team projects, strengthening analytical problem-solving.",
      "Gained end-to-end exposure to the entire AI model lifecycle: dataset preparation, model training, evaluation metrics, and deployment.",
      "Built Python automated scripts integrating machine learning pipelines with external services and data stores.",
    ],
    tags: ["Python", "Machine Learning", "Generative AI", "Model Lifecycle", "Data Science"],
  },
];

const educationData: TimelineItem[] = [
  {
    role: "B.E. in Computer Science and Design",
    organization: "ATME College of Engineering (VTU)",
    location: "Mysore, Karnataka, India",
    period: "Dec 2022 – Dec 2026",
    type: "education",
    summary:
      "Four-year undergraduate degree combining core computer science fundamentals (DSA, OOP, OS, DBMS) with interaction design, full-stack engineering, and AI/ML.",
    responsibilities: [
      "Graduating with a strong 7.85 CGPA across engineering coursework.",
      "Completed final year major project: Cardio Myocardium MRI Image Segmentation using DeepLabV3 and ResNet.",
      "Solved 400+ algorithmic and data structure problems across competitive platforms.",
    ],
    tags: ["7.85 CGPA", "DSA", "DBMS", "Computer Networks", "OOP", "AI/ML", "DevOps & Cloud"],
  },
  {
    role: "Pre-University College (Class 11–12), Science",
    organization: "Gopalswamy Shishu Vihara Independent PU College",
    location: "Mysore, Karnataka, India",
    period: "Jan 2021 – Dec 2022",
    type: "education",
    summary:
      "Pre-university education with an intensive focus on Physics, Chemistry, Mathematics, and Computer Science fundamentals.",
    responsibilities: [
      "Developed foundational programming skills in C++ and algorithmic thinking.",
      "Achieved first-class distinction in science and mathematics state board examinations.",
    ],
    tags: ["Physics", "Chemistry", "Mathematics", "Computer Science"],
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-28 relative bg-[#070709] border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>04 // Career Trajectory</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground tracking-tight">
              Experience & <span className="text-gradient-primary">Education</span>
            </h2>
          </div>

          <p className="text-sm md:text-base text-muted-foreground max-w-md font-body leading-relaxed">
            Verified software development internships, engineering degrees, and production milestones backed by proven technical execution.
          </p>
        </div>

        {/* Dual Grid: Industry Experience & Education */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Industry Experience Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground">
                Professional Internships
              </h3>
            </div>

            <div className="space-y-8 relative pl-6 before:absolute before:left-2 before:top-3 before:bottom-3 before:w-[1px] before:bg-white/10">
              {experienceData.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative group"
                >
                  {/* Timeline Node Dot */}
                  <div className="absolute -left-[30px] top-1.5 w-3 h-3 rounded-full bg-primary ring-4 ring-[#070709] group-hover:scale-125 transition-transform" />

                  <div className="card-elevated p-6 border-white/10 group-hover:border-primary/30 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono text-primary font-bold px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20">
                        {item.period}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    </div>

                    <h4 className="font-display font-bold text-lg md:text-xl text-foreground group-hover:text-primary transition-colors">
                      {item.role}
                    </h4>

                    <div className="text-sm font-semibold text-muted-foreground/90 flex items-center gap-1.5 mb-3">
                      <Building2 className="w-3.5 h-3.5 text-primary" />
                      <span>{item.organization}</span>
                    </div>

                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-4">
                      {item.summary}
                    </p>

                    <ul className="space-y-1.5 text-xs text-foreground/80 mb-4">
                      {item.responsibilities.map((r, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
              <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground">
                Academic Background
              </h3>
            </div>

            <div className="space-y-8 relative pl-6 before:absolute before:left-2 before:top-3 before:bottom-3 before:w-[1px] before:bg-white/10">
              {educationData.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative group"
                >
                  {/* Timeline Node Dot */}
                  <div className="absolute -left-[30px] top-1.5 w-3 h-3 rounded-full bg-accent ring-4 ring-[#070709] group-hover:scale-125 transition-transform" />

                  <div className="card-elevated p-6 border-white/10 group-hover:border-accent/30 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono text-accent font-bold px-2.5 py-1 rounded-md bg-accent/10 border border-accent/20">
                        {item.period}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    </div>

                    <h4 className="font-display font-bold text-lg md:text-xl text-foreground group-hover:text-accent transition-colors">
                      {item.role}
                    </h4>

                    <div className="text-sm font-semibold text-muted-foreground/90 flex items-center gap-1.5 mb-3">
                      <GraduationCap className="w-3.5 h-3.5 text-accent" />
                      <span>{item.organization}</span>
                    </div>

                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-4">
                      {item.summary}
                    </p>

                    <ul className="space-y-1.5 text-xs text-foreground/80 mb-4">
                      {item.responsibilities.map((r, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
