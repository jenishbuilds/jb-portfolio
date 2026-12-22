import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticWrapper from "./MagneticWrapper";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  // { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Unified Sticky Wrapper — Both Navbar and ThemeToggle stay visible on scroll */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="fixed top-6 left-0 right-0 z-50 flex items-center justify-center px-4 pointer-events-none"
      >
        {/* Main Navbar Pill */}
        <nav className="flex items-center gap-1 px-2 py-2 rounded-full bg-background/80 backdrop-blur-md border border-border shadow-[0_4px_20px_hsl(var(--foreground)/0.05)] pointer-events-auto">
          <MagneticWrapper strength={0.3}>
            <span className="font-display font-bold text-lg px-4 text-foreground cursor-default">
              JB.
            </span>
          </MagneticWrapper>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <MagneticWrapper key={link.label} strength={0.15}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className="px-4 py-1.5 text-sm font-body text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent scale-0 group-hover:scale-100 transition-transform duration-300" />
                </button>
              </MagneticWrapper>
            ))}
          </div>

          <MagneticWrapper strength={0.2}>
            <button
              onClick={() => scrollTo("#contact")}
              className="hidden md:block ml-2 px-5 py-1.5 text-sm font-body font-medium bg-foreground text-background rounded-full hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            >
              Let's Talk
            </button>
          </MagneticWrapper>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden px-3 py-1.5 text-sm font-mono-label text-foreground"
          >
            {menuOpen ? "✕ Close" : "● Menu"}
          </button>
        </nav>

        {/* Theme Toggle Pill — Inside the SAME sticky wrapper so it stays aligned */}
        <div className="absolute right-4 md:right-6 top-0 pointer-events-auto">
          <div className="flex items-center gap-1 px-2 py-2 rounded-full bg-background/80 backdrop-blur-md border border-border shadow-[0_4px_20px_hsl(var(--foreground)/0.05)]">
            <MagneticWrapper strength={0.15}>
              <ThemeToggle />
            </MagneticWrapper>
          </div>
        </div>
      </motion.div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.08, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                onClick={() => scrollTo(link.href)}
                className="font-display text-5xl font-bold text-foreground hover:text-accent transition-colors relative group"
              >
                {link.label}
                <span className="absolute -left-8 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent scale-0 group-hover:scale-100 transition-transform duration-300" />
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              onClick={() => scrollTo("#contact")}
              className="mt-4 px-8 py-3 bg-foreground text-background rounded-full font-body font-medium"
            >
              Let's Talk
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;