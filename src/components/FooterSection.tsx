import { motion } from "framer-motion";
import ScrollSticker from "./ScrollSticker";
import MagneticWrapper from "./MagneticWrapper";

const FooterSection = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden">
      {/* Back to top sticker */}
      <div className="absolute top-2/3 right-4 md:top-28 md:right-12 z-10 block cursor-pointer" onClick={scrollToTop}>
        <ScrollSticker variant="lime" rotate={-4} direction="bottom">
          ↑ Back to Top
        </ScrollSticker>
      </div>

      {/* Footer info */}
      <div className="px-6 md:px-12 lg:px-24 py-10 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-border max-w-[1440px] mx-auto">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-lg text-center md:text-left text-foreground"
          >
            JB.
          </motion.p>
          <p className="font-mono text-xs tracking-wider uppercase text-muted-foreground mt-1">All Rights Reserved</p>
        </div>
        <div className="flex gap-6">
          {[
            // { label: "GitHub", href: "https://github.com/jenishbuilds" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/jenishbhimbha" },
            // { label: "Twitter", href: "#" },
          ].map((link) => (
            <MagneticWrapper key={link.label} strength={0.25}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs tracking-wider uppercase text-muted-foreground hover:text-accent transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-accent hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            </MagneticWrapper>
          ))}
        </div>
        <p className="font-mono text-xs tracking-wider uppercase text-muted-foreground">@2026</p>
      </div>

      {/* Giant scrolling name */}
      <div className="overflow-hidden py-4 border-t border-border">
        <div className="flex w-max animate-marquee" style={{ animationDuration: "100s" }}>
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="font-display font-extrabold text-[8vw] whitespace-nowrap text-foreground/[0.04] mx-4 select-none"
            >
              JENISH BHIMBHA — CREATIVE DESIGNER & DEVELOPER &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
