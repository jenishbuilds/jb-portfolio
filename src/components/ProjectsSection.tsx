import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import ScrollSticker from "./ScrollSticker";
import TextReveal from "./TextReveal";

const projects = [
  {
    title: "GetMails",
    category: "Product Design & Development",
    image: `${import.meta.env.BASE_URL}/images/getmails.webp`,
    link: "https://www.getmails.io/",
    num: "01",
    comingSoon: false,
  },
  {
    title: "GetKeywords",
    category: "Product Design & Development",
    image: `${import.meta.env.BASE_URL}/images/getkeywords.webp`,
    link: "https://www.getkeywords.io/",
    num: "02",
    comingSoon: false,
  },
  {
    title: "GetFeedy",
    category: "Product Design & Development",
    image: `${import.meta.env.BASE_URL}/images/getfeedy.webp`,
    link: "#",
    num: "03",
    comingSoon: false,
  },
  {
    title: "GetBotz",
    category: "Product Design & Development",
    image: `${import.meta.env.BASE_URL}/images/getbotz.webp`,
    link: "https://www.getbotz.io/",
    num: "04",
    comingSoon: false,
  },
  {
    title: "Tarot Card Reading",
    category: "Web App & Experience",
    image: `${import.meta.env.BASE_URL}/images/arcana.webp`,
    link: "#",
    num: "05",
    comingSoon: true,
  },
];

const ProjectCard = ({
  project,
  index,
}: {
  project: typeof projects[0];
  index: number;
}) => {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouse = (e: React.MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetMouse = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const isComingSoon = project.comingSoon;

  return (
    <motion.a
      ref={cardRef}
      href={isComingSoon ? undefined : project.link}
      target={isComingSoon ? undefined : "_blank"}
      rel={isComingSoon ? undefined : "noopener noreferrer"}
      onClick={(e) => {
        if (isComingSoon) e.preventDefault();
      }}
      aria-disabled={isComingSoon}
      initial={{ opacity: 0, y: 100, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.9,
        ease: [0.23, 1, 0.32, 1],
        delay: index * 0.1,
      }}
      onMouseMove={isComingSoon ? undefined : handleMouse}
      onMouseLeave={isComingSoon ? undefined : resetMouse}
      style={
        isComingSoon
          ? undefined
          : { rotateX, rotateY, transformPerspective: 800 }
      }
      className={`group block relative will-change-transform ${
        isComingSoon ? "cursor-not-allowed" : ""
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-card border border-border group-hover:border-accent/50 transition-colors duration-500">
        {/* Shine effect on hover */}
        <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-tr from-transparent via-accent/5 to-transparent pointer-events-none" />
        <img
          src={project.image}
          alt={project.title}
          className={`w-full h-full object-cover transition-all duration-700 ease-out ${
            isComingSoon
              ? "grayscale opacity-60"
              : "grayscale group-hover:grayscale-0 group-hover:scale-105"
          }`}
          loading="lazy"
        />

        {/* Coming Soon Badge */}
        {isComingSoon && (
          <div className="absolute top-4 right-4 z-20">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-[10px] font-mono font-bold tracking-[0.15em] uppercase shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-foreground animate-pulse" />
              Coming Soon
            </span>
          </div>
        )}

        {/* Overlay number */}
        <div
          className={`absolute top-4 left-4 transition-all duration-500 ${
            isComingSoon
              ? "opacity-100 translate-y-0"
              : "opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
          }`}
        >
          <span className="font-display font-extrabold text-7xl text-background/20">
            {project.num}
          </span>
        </div>

        {/* Hover arrow — hidden for coming soon */}
        {!isComingSoon && (
          <motion.div
            className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500"
            whileHover={{ rotate: 45 }}
          >
            <span className="text-accent-foreground text-lg font-bold">↗</span>
          </motion.div>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between">
        <div>
          <h3
            className={`font-display font-bold text-xl md:text-2xl transition-colors duration-300 ${
              isComingSoon
                ? "text-foreground"
                : "text-foreground group-hover:text-accent"
            }`}
          >
            {project.title}
          </h3>
          <p className="font-mono text-xs tracking-wider uppercase text-muted-foreground mt-1">
            {project.category}
          </p>
        </div>
        <span className="font-mono text-xs text-muted-foreground mt-2">
          {project.num}
        </span>
      </div>
    </motion.a>
  );
};

const ProjectsSection = () => {
  return (
    <section
      id="work"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-[1440px] mx-auto relative"
    >
      {/* Scroll stickers */}
      <div className="absolute top-16 right-8 md:right-16 z-10 hidden md:block">
        <ScrollSticker variant="lime" rotate={6} direction="right">
          ✦ Latest Work
        </ScrollSticker>
      </div>
      <div className="absolute top-1/3 left-4 md:left-8 z-10 hidden md:block">
        <ScrollSticker variant="glass" rotate={-4} direction="left">
          UI / UX
        </ScrollSticker>
      </div>
      <div className="absolute bottom-24 right-12 md:right-24 z-10 hidden md:block">
        <ScrollSticker variant="dark" rotate={3} direction="right">
          ★ Top Rated
        </ScrollSticker>
      </div>

      <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">
            ( Selected Projects )
          </p>
          <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-foreground leading-[0.95]">
            <TextReveal>Crafted with</TextReveal>
            <br />
            <TextReveal delay={0.15}>
              <span className="text-accent">passion</span>
            </TextReveal>
          </h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-body text-muted-foreground text-base max-w-sm"
        >
          A curated collection of projects that showcase creative problem-solving
          and technical expertise.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;