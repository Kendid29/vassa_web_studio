"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface TeamRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function TeamReveal({ children, className, delay = 0 }: TeamRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver !== "function" || !element.animate) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    let animation: Animation | undefined;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      if (preference.matches || element.matches(":focus-within")) return;

      animation = element.animate(
        [
          { opacity: 0, transform: "translateY(20px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 650, delay, easing: "ease-out", fill: "backwards" },
      );
    });

    function stopReveal() {
      observer.disconnect();
      animation?.cancel();
    }

    observer.observe(element);
    preference.addEventListener("change", stopReveal);
    element.addEventListener("focusin", stopReveal);
    return () => {
      stopReveal();
      preference.removeEventListener("change", stopReveal);
      element.removeEventListener("focusin", stopReveal);
    };
  }, [delay]);

  return <div ref={ref} className={className}>{children}</div>;
}
