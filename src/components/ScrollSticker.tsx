import { motion } from "framer-motion";

interface ScrollStickerProps {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  variant?: "lime" | "outline" | "dark" | "glass";
  direction?: "left" | "right" | "top" | "bottom";
  scale?: number;
}

const ScrollSticker = ({
  children,
  className = "",
  rotate = 0,
  variant = "lime",
  direction = "left",
  scale = 1,
}: ScrollStickerProps) => {
  const variantClasses = {
    lime: "bg-accent text-accent-foreground shadow-[0_4px_20px_hsl(var(--accent)/0.3)]",
    outline: "bg-background/80 backdrop-blur-sm border-2 border-foreground text-foreground",
    dark: "bg-foreground text-primary-foreground shadow-[0_4px_20px_hsl(var(--foreground)/0.2)]",
    glass: "bg-background/60 backdrop-blur-md border border-border text-foreground shadow-[0_8px_32px_hsl(var(--foreground)/0.08)]",
  };

  // Reduced offsets so stickers never start off-screen on small viewports
  const directionOffset = {
    left:   { x: -24, y: 12 },
    right:  { x: 24,  y: 12 },
    top:    { x: 0,   y: -24 },
    bottom: { x: 0,   y: 24 },
  };

  return (
    <motion.div
      initial={{
        scale: 0.6,
        rotate: rotate - 10,
        opacity: 0,
        x: directionOffset[direction].x,
        y: directionOffset[direction].y,
      }}
      whileInView={{
        scale,
        rotate,
        opacity: 1,
        x: 0,
        y: 0,
      }}
      // amount: 0.1 fires as soon as any part is visible — fixes mobile clipping
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 18,
        mass: 0.8,
      }}
      whileHover={{
        scale: scale * 1.1,
        rotate: rotate + 3,
        transition: { duration: 0.2 },
      }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs tracking-wider uppercase cursor-default select-none ${variantClasses[variant]} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default ScrollSticker;