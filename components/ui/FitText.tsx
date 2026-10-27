"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Sizes a single line of text so its letters span the container exactly.
 * The letter-spacing that trails the final letter is measured and cancelled.
 */
export default function FitText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const wrap = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const w = wrap.current;
    const l = line.current;
    if (!w || !l) return;
    const fit = () => {
      l.style.fontSize = "100px";
      const tracking = parseFloat(getComputedStyle(l).letterSpacing) || 0;
      const size = Math.floor((100 * w.clientWidth) / (l.scrollWidth - tracking) * 100) / 100;
      l.style.fontSize = `${size}px`;
      l.style.marginRight = `${-(tracking * size) / 100}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(w);
    return () => ro.disconnect();
  }, []);

  return (
    <span ref={wrap} className="block w-full">
      <span ref={line} className={`inline-block whitespace-nowrap ${className}`} style={{ fontSize: "9.6vw" }}>
        {children}
      </span>
    </span>
  );
}
