import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Github, Linkedin, FileText, CheckCircle, Sparkles, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Full-Stack Web Application",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission / mailto fallback
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      toast.success("Thank you! Your message has been received. I will get back to you shortly.");

      // Open mail client as fallback
      const subject = encodeURIComponent(`Project Inquiry: ${formData.projectType} from ${formData.name}`);
      const body = encodeURIComponent(
        `Hi Mohammed Afnan,\n\nMy name is ${formData.name} (${formData.email}).\n\nProject Type: ${formData.projectType}\n\nMessage:\n${formData.message}\n`
      );
      window.open(`mailto:afuaduis838@gmail.com?subject=${subject}&body=${body}`, "_blank");
    }, 600);
  };

  return (
    <section id="contact" className="py-28 relative bg-[#070709] border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase mb-3">
              <Mail className="w-3.5 h-3.5" />
              <span>07 // Direct Inquiry</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground tracking-tight">
              Have an idea? <br />
              <span className="text-gradient-primary">Let's build it.</span>
            </h2>
          </div>

          <p className="text-sm md:text-base text-muted-foreground max-w-md font-body leading-relaxed">
            Whether you're looking for a premium portfolio, business website or custom digital product, let's create something people remember.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Info & Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-display font-bold text-foreground">
                Let's connect & collaborate.
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Currently open for full-time Full Stack Developer roles, AI/ML engineering positions, and selective high-impact client projects.
              </p>
            </div>

            {/* Contact Pills */}
            <div className="space-y-4">
              <a
                href="mailto:afuaduis838@gmail.com"
                className="card-elevated p-4 flex items-center gap-4 border-white/10 hover:border-primary/40 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase block">
                    Direct Email
                  </span>
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    afuaduis838@gmail.com
                  </span>
                </div>
              </a>

              <a
                href="tel:+919480224372"
                className="card-elevated p-4 flex items-center gap-4 border-white/10 hover:border-primary/40 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase block">
                    Phone & WhatsApp
                  </span>
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    +91 94802 24372
                  </span>
                </div>
              </a>

              <div className="card-elevated p-4 flex items-center gap-4 border-white/10">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase block">
                    Current Location
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    Mysore, Karnataka, India
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links & Resume Download */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase block">
                Connect Online
              </span>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/Afnan838"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-foreground flex items-center gap-2 transition-all hover:scale-105"
                >
                  <Github className="w-4 h-4 text-primary" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
                </a>

                <a
                  href="https://www.linkedin.com/in/mohammed-afnan-080860247"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-foreground flex items-center gap-2 transition-all hover:scale-105"
                >
                  <Linkedin className="w-4 h-4 text-primary" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
                </a>

                <a
                  href="/Mohammed Afnan.cert.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-primary/10 hover:bg-primary/20 border border-primary/30 text-xs font-mono text-primary font-semibold flex items-center gap-2 transition-all hover:scale-105"
                >
                  <FileText className="w-4 h-4" />
                  <span>Verified Credentials (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="card-elevated p-8 md:p-10 border-white/10 relative">
              <h3 className="font-display font-bold text-xl text-foreground mb-6">
                Start a Conversation
              </h3>

              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-display font-bold text-foreground">
                    Message Dispatched
                  </h4>
                  <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    Thank you! Your inquiry has been forwarded directly to Mohammed Afnan. A response will follow within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-foreground hover:bg-white/10 transition-all"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-mono text-muted-foreground uppercase block mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#090a0e] border border-white/10 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary transition-all"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-muted-foreground uppercase block mb-2">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#090a0e] border border-white/10 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-muted-foreground uppercase block mb-2">
                      Project Type
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#090a0e] border border-white/10 text-sm text-foreground focus:outline-none focus:border-primary transition-all"
                    >
                      <option value="Full-Stack Web Application">Full-Stack Web Application (MERN)</option>
                      <option value="Premium Portfolio / Editorial Website">Premium Portfolio / Editorial Website</option>
                      <option value="AI / Computer Vision Product">AI / Computer Vision Product</option>
                      <option value="Robotic Process Automation (UiPath)">Robotic Process Automation (UiPath)</option>
                      <option value="Full-time Engineering Role">Full-time Engineering Role / Hiring</option>
                      <option value="Other Collaboration">Other Collaboration</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-muted-foreground uppercase block mb-2">
                      Message & Requirements
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell me about your product requirements, timelines, or role opportunity..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#090a0e] border border-white/10 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-display font-bold text-sm hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.01] disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? "Transmitting..." : "Let's Build"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
