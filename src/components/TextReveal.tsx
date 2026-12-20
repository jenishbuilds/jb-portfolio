import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down";
}

const TextReveal = ({ children, className = "", delay = 0, direction = "up" }: TextRevealProps) => {
  const yFrom = direction === "up" ? "100%" : "-100%";

  return (
    <span className={`inline-block overflow-hidden ${className}`}>
      <motion.span
        className="inline-block"
        initial={{ y: yFrom, opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{
          duration: 0.8,
          ease: [0.23, 1, 0.32, 1],
          delay,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
};

export default TextReveal;
