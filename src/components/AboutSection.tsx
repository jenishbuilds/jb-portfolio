import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import ScrollSticker from "./ScrollSticker";
import TextReveal from "./TextReveal";

const AnimatedCounter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1500;
    const startTime = Date.now();
    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.floor(eased * target);
      setCount(start);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return <span ref={ref} className="tabular-nums">{count}{suffix}</span>;
};

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const tags = ["HTML5", "CSS3", "JavaScript", "jQuery", "Node.js", "React.js", "Wordpress", "Bootstrap5", "TailwindCSS", "Figma", "Canva", "MySQL", "phpMyAdmin" ];

  return (
    <section ref={sectionRef} id="about" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-[1440px] mx-auto relative">
      {/* Scroll stickers */}
      <div className="absolute top-12 right-8 md:right-20 z-10 block">
        <ScrollSticker variant="lime" rotate={-6} direction="right">
          ● Open to Work
        </ScrollSticker>
      </div>
      <div className="absolute bottom-12 md:bottom-20 left-8 md:left-12 z-10 block">
        <ScrollSticker variant="outline" rotate={5} direction="left">
          Since 2022
        </ScrollSticker>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">( About )</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1] mb-8">
            <TextReveal>Creating digital</TextReveal>
            <br />
            <TextReveal delay={0.15}>
              <span className="text-accent">excellence</span>
            </TextReveal>
          </h2>
          <div className="space-y-4">
            <p className="font-body text-muted-foreground text-lg leading-relaxed max-w-lg">
              With a passion for innovative design and cutting-edge technology, I transform ideas into captivating digital experiences.
            </p>
            <p className="font-body text-muted-foreground text-base leading-relaxed max-w-lg">
              I blend creativity with technical precision to deliver products that stand out. Every pixel is intentional, every interaction is meaningful.
            </p>
          </div>

          {/* Tags with staggered reveal */}
          <div className="flex flex-wrap gap-2 mt-8">
            {tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.7, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ scale: 1.08, y: -2 }}
                className="px-4 py-1.5 rounded-pill border border-border bg-card font-mono text-xs tracking-wider uppercase text-muted-foreground hover:border-accent hover:text-accent hover:shadow-[0_4px_12px_hsl(var(--accent)/0.15)] transition-[border-color,color,box-shadow] duration-300 cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Right: Stats */}
        <motion.div style={{ y }} className="relative">
          <div className="grid grid-cols-2 gap-6">
            {[
              { num: 5, suffix: "+", label: "Years Experience", symbol: "✦" },
              { num: 17, suffix: "+", label: "Projects Completed", symbol: "★" },
              { num: 10, suffix: "+", label: "Happy Clients", symbol: "♥" },
              { num: 99, suffix: "%", label: "Client Satisfaction", symbol: "◆" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className="bg-card rounded-xl p-6 md:p-8 border border-border relative overflow-hidden group hover:border-accent transition-[border-color,box-shadow] duration-300 hover:shadow-[0_8px_30px_hsl(var(--accent)/0.12)]"
              >
                <span className="absolute top-3 right-3 text-lg opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:rotate-12 group-hover:scale-125 text-accent">
                  {stat.symbol}
                </span>
                <span className="font-display font-extrabold text-3xl md:text-6xl text-foreground block">
                  <AnimatedCounter target={stat.num} suffix={stat.suffix} />
                </span>
                <span className="font-mono text-xs tracking-wider uppercase text-muted-foreground mt-2 block">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Skill bars */}
          <div className="mt-8 space-y-5">
            {[
              { label: "Design", pct: 90 },
              { label: "Development", pct: 70 },
              { label: "Problem Solving", pct: 85 },
            ].map((skill, i) => (
              <div key={skill.label}>
                <div className="flex justify-between mb-2">
                  <span className="font-mono text-xs tracking-wider uppercase text-foreground">{skill.label}</span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">{skill.pct}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-pill overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1], delay: 0.3 + i * 0.15 }}
                    className="h-full bg-accent rounded-pill"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
