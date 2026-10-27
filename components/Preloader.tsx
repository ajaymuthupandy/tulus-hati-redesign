"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { stopScroll } from "./SmoothScroll";

declare global {
  interface Window {
    __thReady?: boolean;
  }
}

export function onReady(cb: () => void) {
  if (window.__thReady) {
    cb();
    return () => {};
  }
  window.addEventListener("th:ready", cb, { once: true });
  return () => window.removeEventListener("th:ready", cb);
}

function ready() {
  window.__thReady = true;
  window.dispatchEvent(new Event("th:ready"));
}

/** The opening curtain: the sun-circle turns in, the name rises, then the curtain lifts onto the hero. */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    const skip =
      document.documentElement.classList.contains("th-seen") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !el;
    if (skip) {
      ready();
      setGone(true);
      return;
    }
    stopScroll(true);
    const tl = gsap.timeline({
      onComplete: () => {
        setGone(true);
        stopScroll(false);
      },
    });
    tl.fromTo(".pl-mark", { scale: 0.4, rotate: -70, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1.1, ease: "expo.out" })
      .fromTo(".pl-letter", { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.04, ease: "expo.out" }, 0.25)
      .to(".pl-inner", { y: -30, opacity: 0, duration: 0.5, ease: "power2.in" }, 1.35)
      .add(() => {
        try {
          sessionStorage.setItem("th-seen", "1");
        } catch {}
        ready();
      }, 1.55)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "expo.inOut" }, 1.5);
    return () => {
      tl.kill();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[90] grid place-items-center bg-forest-deep text-sage"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden
    >
      <div className="pl-inner flex flex-col items-center gap-6">
        <Image src="/logo-mark.png" alt="" width={400} height={371} priority className="pl-mark w-[clamp(96px,12vw,150px)]" />
        <span className="flex overflow-hidden">
          {"Tulus Hati".split("").map((ch, i) => (
            <span key={i} className="pl-letter wordmark inline-block text-[clamp(18px,2vw,26px)]">
              {ch === " " ? " " : ch}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
