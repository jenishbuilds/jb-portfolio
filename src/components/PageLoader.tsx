import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const PageLoader = () => {
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 3;
      });
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-foreground flex flex-col items-center justify-center"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-display font-extrabold text-6xl md:text-8xl text-primary-foreground"
          >
            JB<span className="text-accent">.</span>
          </motion.span>
          <div className="mt-8 w-48 h-[2px] bg-primary-foreground/20 rounded-pill overflow-hidden">
            <motion.div
              className="h-full bg-accent rounded-pill"
              style={{ width: `${Math.min(count, 100)}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <motion.span
            className="mt-3 font-mono text-xs tracking-widest text-primary-foreground/50 tabular-nums"
          >
            {Math.min(count, 100)}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
