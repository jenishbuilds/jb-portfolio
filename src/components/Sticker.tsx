import { motion } from "framer-motion";

interface StickerProps {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  delay?: number;
  variant?: "lime" | "outline" | "dark";
}

const Sticker = ({ children, className = "", rotate = 0, delay = 0, variant = "lime" }: StickerProps) => {
  const variantClasses = {
    lime: "bg-accent text-accent-foreground",
    outline: "bg-background border-2 border-foreground text-foreground",
    dark: "bg-foreground text-primary-foreground",
  };

  return (
    <motion.div
      initial={{ scale: 0, rotate: rotate - 10, opacity: 0 }}
      animate={{ scale: 1, rotate, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay,
      }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-pill font-mono text-xs tracking-wider uppercase shadow-md ${variantClasses[variant]} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </motion.div>
  );
};

export default Sticker;
