import { motion } from "framer-motion";
import { useState } from "react";
import ScrollSticker from "./ScrollSticker";
import TextReveal from "./TextReveal";
import MagneticWrapper from "./MagneticWrapper";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:jenishbuilds@gmail.com?subject=Portfolio Contact from ${formData.name}&body=${formData.message}`;
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-[1440px] mx-auto relative">
      {/* Scroll stickers */}
      <div className="absolute top-8 right-6 md:right-16 z-10 hidden md:block">
        <ScrollSticker variant="lime" rotate={5} direction="right">
          ✉ Say Hello
        </ScrollSticker>
      </div>
      <div className="absolute bottom-16 left-8 md:left-16 z-10 hidden md:block">
        <ScrollSticker variant="glass" rotate={-3} direction="left">
          24h Response
        </ScrollSticker>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">( Get in Touch )</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1] mb-6">
            <TextReveal>Let's create</TextReveal>
            <br />
            <TextReveal delay={0.15}>
              <span className="text-accent">together</span>
            </TextReveal>
          </h2>
          <p className="font-body text-muted-foreground text-lg mb-8 max-w-md">
            Have a project in mind? Let's discuss how we can bring your vision to life.
          </p>

          <div className="space-y-4">
            <MagneticWrapper strength={0.15}>
              <a
                href="mailto:jenishbuilds@gmail.com"
                className="flex items-center gap-3 font-mono text-sm tracking-wider text-foreground hover:text-accent transition-colors group"
              >
                <span className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-colors duration-300 group-hover:shadow-[0_4px_12px_hsl(var(--accent)/0.3)]">
                  <span className="text-sm group-hover:text-accent-foreground">✉</span>
                </span>
                jenishbuilds@gmail.com
              </a>
            </MagneticWrapper>
            <MagneticWrapper strength={0.15}>
              <a
                href="https://github.com/jenishbuilds"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-mono text-sm tracking-wider text-foreground hover:text-accent transition-colors group"
              >
                <span className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-colors duration-300 group-hover:shadow-[0_4px_12px_hsl(var(--accent)/0.3)]">
                  <span className="text-sm group-hover:text-accent-foreground">⌘</span>
                </span>
                GitHub
              </a>
            </MagneticWrapper>
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="space-y-8 bg-card rounded-2xl p-8 md:p-10 border border-border shadow-[0_8px_40px_hsl(var(--foreground)/0.04)]"
        >
          {[
            { name: "name", label: "Name", type: "text", placeholder: "Your name" },
            { name: "email", label: "Email", type: "email", placeholder: "your@email.com" },
          ].map((field) => (
            <div key={field.name} className="relative">
              <label className={`font-mono text-xs tracking-wider uppercase block mb-2 transition-colors duration-300 ${focused === field.name ? "text-accent" : "text-muted-foreground"}`}>
                {field.label}
              </label>
              <input
                type={field.type}
                value={formData[field.name as keyof typeof formData]}
                onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                onFocus={() => setFocused(field.name)}
                onBlur={() => setFocused(null)}
                className="w-full bg-transparent border-b-2 border-border py-3 font-body text-foreground focus:outline-none focus:border-accent transition-colors duration-300 placeholder:text-muted-foreground/40"
                placeholder={field.placeholder}
                required
              />
            </div>
          ))}
          <div className="relative">
            <label className={`font-mono text-xs tracking-wider uppercase block mb-2 transition-colors duration-300 ${focused === "message" ? "text-accent" : "text-muted-foreground"}`}>
              Message
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              onFocus={() => setFocused("message")}
              onBlur={() => setFocused(null)}
              rows={4}
              className="w-full bg-transparent border-b-2 border-border py-3 font-body text-foreground focus:outline-none focus:border-accent transition-colors duration-300 resize-none placeholder:text-muted-foreground/40"
              placeholder="Tell me about your project..."
              required
            />
          </div>
          <MagneticWrapper strength={0.15}>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full mt-2 px-8 py-4 bg-foreground text-primary-foreground rounded-pill font-body font-medium hover:bg-accent hover:text-accent-foreground transition-colors duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">Send Message ↗</span>
              <motion.span
                className="absolute inset-0 bg-accent"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              />
            </motion.button>
          </MagneticWrapper>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
