import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import ScrollSticker from "./ScrollSticker";
import TextReveal from "./TextReveal";
import MagneticWrapper from "./MagneticWrapper";

// 🔑 Replace this with your actual Web3Forms Access Key
const WEB3FORMS_ACCESS_KEY = "701a5cb5-2dbd-4090-aebd-d410795c828f";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [focused, setFocused] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        name: formData.name,
        email: formData.email,
        message: formData.message,
        subject: `Portfolio Contact from ${formData.name}`,
        from_name: "JB Portfolio",
        botcheck: "", // Honeypot field for spam protection
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus({
          type: "success",
          message: "Message sent! I'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-[1440px] mx-auto relative"
    >
      {/* Scroll stickers */}
      <div className="absolute top-8 right-6 md:right-16 z-30 pointer-events-none">
        <ScrollSticker variant="lime" rotate={5} direction="right">
          ✉ Say Hello
        </ScrollSticker>
      </div>
      <div className="absolute bottom-16 left-8 md:left-16 z-30 pointer-events-none">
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
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">
            ( Get in Touch )
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1] mb-6">
            <TextReveal>Let's create</TextReveal>
            <br />
            <TextReveal delay={0.15}>
              <span className="text-accent">together</span>
            </TextReveal>
          </h2>
          <p className="font-body text-muted-foreground text-lg mb-8 max-w-md">
            Have a project in mind? Let's discuss how we can bring your vision to
            life.
          </p>

          <div className="space-y-4">
            <MagneticWrapper strength={0.15}>
              <a
                href="mailto:jenishbuilds@gmail.com"
                className="flex items-center gap-3 font-mono text-sm tracking-wider text-foreground hover:text-accent transition-colors group"
              >
                <span className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-colors duration-300 group-hover:shadow-[0_4px_12px_hsl(var(--accent)/0.3)]">
                  <span className="text-sm group-hover:text-accent-foreground">
                    ✉
                  </span>
                </span>
                jenishbuilds@gmail.com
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
            {
              name: "name",
              label: "Name",
              type: "text",
              placeholder: "Your name",
            },
            {
              name: "email",
              label: "Email",
              type: "email",
              placeholder: "your@email.com",
            },
          ].map((field) => (
            <div key={field.name} className="relative">
              <label
                className={`font-mono text-xs tracking-wider uppercase block mb-2 transition-colors duration-300 ${
                  focused === field.name ? "text-accent" : "text-muted-foreground"
                }`}
              >
                {field.label}
              </label>
              <input
                type={field.type}
                value={formData[field.name as keyof typeof formData]}
                onChange={(e) =>
                  setFormData({ ...formData, [field.name]: e.target.value })
                }
                onFocus={() => setFocused(field.name)}
                onBlur={() => setFocused(null)}
                className="w-full bg-transparent border-b-2 border-border py-3 font-body text-foreground focus:outline-none focus:border-accent transition-colors duration-300 placeholder:text-muted-foreground/40"
                placeholder={field.placeholder}
                required
                disabled={isSubmitting}
              />
            </div>
          ))}

          <div className="relative">
            <label
              className={`font-mono text-xs tracking-wider uppercase block mb-2 transition-colors duration-300 ${
                focused === "message" ? "text-accent" : "text-muted-foreground"
              }`}
            >
              Message
            </label>
            <textarea
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              onFocus={() => setFocused("message")}
              onBlur={() => setFocused(null)}
              rows={4}
              className="w-full bg-transparent border-b-2 border-border py-3 font-body text-foreground focus:outline-none focus:border-accent transition-colors duration-300 resize-none placeholder:text-muted-foreground/40"
              placeholder="Tell me about your project..."
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Hidden Honeypot field for spam protection */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />

          <MagneticWrapper strength={0.15}>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.97 }}
              className="w-full mt-2 px-8 py-4 bg-foreground text-primary-foreground rounded-pill font-body font-medium hover:bg-accent hover:text-accent-foreground transition-colors duration-300 relative overflow-hidden group disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </span>
              {!isSubmitting && (
                <motion.span
                  className="absolute inset-0 bg-accent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                />
              )}
            </motion.button>
          </MagneticWrapper>

          {/* Status Message */}
          <AnimatePresence>
            {status && (
              <motion.div
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p
                  className={`font-mono text-xs tracking-wider px-4 py-3 rounded-xl border ${
                    status.type === "success"
                      ? "bg-accent/40 border-accent/30 text-foreground"
                      : "bg-red-500/10 border-red-500/30 text-red-500"
                  }`}
                >
                  {status.type === "success" ? "✓ " : "✕ "}
                  {status.message}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;