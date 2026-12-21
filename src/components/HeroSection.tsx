import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Sticker from "./Sticker";
import MagneticWrapper from "./MagneticWrapper";

const letterVariants = {
  hidden: { y: 80, opacity: 0, rotateX: 40 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: {
      delay: 0.6 + i * 0.035,
      duration: 0.9,
      ease: [0.23, 1, 0.32, 1],
    },
  }),
};

const AnimatedText = ({ text, className }: { text: string; className?: string }) => (
  <span className={`inline-flex overflow-hidden perspective-[800px] ${className}`}>
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        custom={i}
        variants={letterVariants}
        initial="hidden"
        animate="visible"
        className="inline-block origin-bottom"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </span>
);

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92]);

  return (
    <section ref={sectionRef} id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Grain overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')]" />

      {/* Animated background circles */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[600px] h-[600px] rounded-full bg-accent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-[120px]"
      />

      {/* Floating stickers with magnetic effect */}
      <div className="absolute top-24 left-8 md:left-16 animate-float">
        <MagneticWrapper strength={0.4}>
          <Sticker variant="lime" rotate={-5} delay={1.2}>
            ● Available for Work
          </Sticker>
        </MagneticWrapper>
      </div>
      <div className="absolute top-32 right-8 md:right-20 animate-float-reverse">
        <MagneticWrapper strength={0.4}>
          <Sticker variant="outline" rotate={3} delay={1.4}>
            Developer & Designer
          </Sticker>
        </MagneticWrapper>
      </div>
      <div className="absolute bottom-32 left-12 md:left-24 animate-float-reverse">
        <MagneticWrapper strength={0.4}>
          <Sticker variant="dark" rotate={-3} delay={1.6}>
            5+ Years Experience
          </Sticker>
        </MagneticWrapper>
      </div>
      <div className="absolute bottom-40 right-10 md:right-28 animate-float">
        <MagneticWrapper strength={0.4}>
          <Sticker variant="lime" rotate={4} delay={1.8}>
            ✦ Creative
          </Sticker>
        </MagneticWrapper>
      </div>

      {/* Center content with parallax + scale */}
      <motion.div style={{ y: titleY, opacity, scale }} className="text-center z-10 pt-4">
        <motion.div
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
            ( Jenish Bhimbha )
          </p>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
            @2025
          </p>
        </motion.div>

        <div className="mt-4">
          <h1 className="font-display font-extrabold text-foreground leading-[0.9] tracking-[-0.04em] text-[2.7rem] sm:text-7xl md:text-8xl lg:text-[9rem]">
            <AnimatedText text="Creative" />
            <br />
            <span className="text-accent">
              <AnimatedText text="Designer &" />
            </span>
            <br />
            <AnimatedText text="Developer" />
          </h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 1.5, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mt-3 text-center text-muted-foreground font-body max-w-md mx-auto text-base md:text-lg"
        >
          Crafting digital experiences that merge creativity with functionality.
        </motion.p>

        {/* CTA Buttons */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <MagneticWrapper strength={0.2}>
            <motion.a
              href="#work"
              onClick={(e) => { e.preventDefault(); document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" }); }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 bg-foreground text-primary-foreground rounded-pill font-body font-medium text-sm hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
            >
              View Projects ↗
            </motion.a>
          </MagneticWrapper>
          <MagneticWrapper strength={0.2}>
            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 bg-transparent border-2 border-foreground text-foreground rounded-pill font-body font-medium text-sm hover:bg-foreground hover:text-primary-foreground transition-colors duration-300"
            >
              Let's Talk
            </motion.a>
          </MagneticWrapper>
        </motion.div> */}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-4 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-px h-8 bg-foreground/30"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
