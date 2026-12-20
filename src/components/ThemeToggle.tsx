import { useState, useEffect, useRef, useCallback } from "react";
import { flushSync } from "react-dom";

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("theme") === "dark" : false
  );
  const btnRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggle = useCallback(() => {
    const btn = btnRef.current;
    if (btn && document.startViewTransition) {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxRadius = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy)
      );
      const transition = document.startViewTransition(() => {
        flushSync(() => setIsDark((d) => !d));
      });
      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${cx}px ${cy}px)`,
              `circle(${maxRadius}px at ${cx}px ${cy}px)`,
            ],
          },
          {
            duration: 700,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      });
    } else {
      setIsDark((d) => !d);
    }
  }, []);

  return (
    <button
      ref={btnRef}
      onClick={toggle}
      type="button"
      aria-label="Toggle theme"
      style={{ background: isDark ? "hsl(220 40% 13%)" : "hsl(200 80% 65%)" }}
      className="relative inline-flex h-7 w-14 shrink-0 items-center rounded-full p-0 border-0 cursor-pointer overflow-visible align-middle transition-colors duration-500"
    >
      {/* Stars */}
      <span
        className="pointer-events-none absolute inset-0 transition-opacity duration-400"
        style={{ opacity: isDark ? 1 : 0 }}
      >
        <span className="absolute left-[6px] top-[6px] h-[2px] w-[2px] rounded-full bg-white/80" />
        <span className="absolute left-[10px] top-[14px] h-[1.5px] w-[1.5px] rounded-full bg-white/60" />
        <span className="absolute left-[16px] top-[8px] h-[2px] w-[2px] rounded-full bg-white/70" />
        <span className="absolute left-[20px] top-[18px] h-[1px] w-[1px] rounded-full bg-white/50" />
        <span className="absolute left-[24px] top-[5px] h-[1.5px] w-[1.5px] rounded-full bg-white/60" />
        <span className="absolute left-[14px] top-[20px] h-[2px] w-[2px] rounded-full bg-white/40" />
      </span>

      {/* Clouds */}
      <span
        className="pointer-events-none absolute inset-0 transition-opacity duration-400"
        style={{ opacity: isDark ? 0 : 1 }}
      >
        <span className="absolute left-[4px] top-[16px] h-1.5 w-3 rounded-full bg-white/50" />
        <span className="absolute left-[14px] top-[10px] h-1.5 w-4 rounded-full bg-white/40" />
        <span className="absolute left-[22px] top-[19px] h-1 w-2.5 rounded-full bg-white/30" />
      </span>

      {/* Sun / Moon knob */}
      <span
        className="absolute top-[3px] h-[22px] w-[22px] rounded-full transition-all duration-300"
        style={{
          left: isDark ? 30 : 3,
          transform: isDark ? "rotate(0deg)" : "rotate(180deg)",
          background: isDark ? "hsl(50 20% 90%)" : "hsl(45 100% 60%)",
          boxShadow: isDark
            ? "inset -3px -1px 0px 0px hsl(200 20% 70%), 0 0 8px hsl(50 20% 90% / 0.3)"
            : "0 0 12px hsl(45 100% 60% / 0.5), 0 0 4px hsl(45 100% 70% / 0.3)",
        }}
      >
        {/* Moon craters */}
        <span
          className="absolute inset-0 transition-opacity duration-300"
          style={{ opacity: isDark ? 1 : 0, transform: isDark ? "scale(1)" : "scale(0.5)" }}
        >
          <span className="absolute left-[10px] top-[4px] h-[4px] w-[4px] rounded-full" style={{ background: "hsl(200 15% 75%)" }} />
          <span className="absolute left-[5px] top-[12px] h-[3px] w-[3px] rounded-full" style={{ background: "hsl(200 15% 78%)" }} />
          <span className="absolute left-[14px] top-[8px] h-[2px] w-[2px] rounded-full" style={{ background: "hsl(200 15% 80%)" }} />
        </span>

        {/* Sun rays */}
        <span
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isDark ? 0 : 1,
            transform: isDark ? "scale(0.5) rotate(-90deg)" : "scale(1) rotate(0deg)",
          }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <span
              key={deg}
              className="absolute -top-[3px] left-1/2 h-[3px] w-[2px] -translate-x-1/2 rounded-full"
              style={{
                background: "hsl(45 100% 60%)",
                transformOrigin: "50% 14px",
                transform: `translateX(-50%) rotate(${deg}deg)`,
              }}
            />
          ))}
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;