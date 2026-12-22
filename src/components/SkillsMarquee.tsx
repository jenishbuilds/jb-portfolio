const skills = [
  "HTML/HTML5", "CSS/CSS3", "BOOTSTRAP", "TAILWIND CSS", "JAVASCRIPT",
  "JQUERY", "NODE.JS", "WORDPRESS", "GITHUB", "UI/UX",
  "PHOTOSHOP", "ILLUSTRATOR", "XD", "FIGMA", "REACT",
];

const MarqueeRow = ({ reverse = false }: { reverse?: boolean }) => (
  <div className="flex overflow-hidden py-5 border-y border-border group">
    <div
      className={`flex shrink-0 gap-4 items-center ${
        reverse ? "animate-marquee-reverse" : "animate-marquee"
      } group-hover:[animation-duration:35s]`}
    >
      {[...skills, ...skills].map((skill, i) => (
        <span key={i} className="flex items-center gap-4">
          <span className="font-display font-bold text-2xl md:text-4xl lg:text-5xl whitespace-nowrap text-foreground/80 hover:text-accent transition-colors duration-300 cursor-default">
            {skill}
          </span>
          <span className="text-accent shrink-0">✦</span>
        </span>
      ))}
    </div>
  </div>
);

const SkillsMarquee = () => {
  return (
    <section className="py-2 overflow-hidden">
      <MarqueeRow />
      <MarqueeRow reverse />
    </section>
  );
};

export default SkillsMarquee;
