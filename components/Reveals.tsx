"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Entrance layer. Each frame (section or footer) plays its own entrance once as it comes into view:
 *   data-split          → a heading built with <SplitWords>, rising word by word
 *   data-reveal         → rise 28px + fade
 *   data-reveal="clip"  → wipe up from the bottom edge (pictures)
 *   data-count="8"      → a number that counts up from zero
 * Frames are triggered as a whole, so nothing at the bottom edge of the last frame can be missed.
 * Content stays visible without script.
 */
export default function Reveals() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      document.querySelectorAll<HTMLElement>("main > section:not(#hero), body > footer").forEach((frame) => {
        const q = <T extends Element>(sel: string) => Array.from(frame.querySelectorAll<T>(sel));
        const words = q<HTMLElement>("[data-split] .split-word");
        const rise = q<HTMLElement>("[data-reveal]:not([data-reveal='clip'])");
        const clips = q<HTMLElement>("[data-reveal='clip']");
        const counts = q<HTMLElement>("[data-count]");

        // y: 0 clears the pixel offset GSAP would otherwise parse from the CSS pre-hide.
        gsap.set(words, { y: 0, yPercent: 110 });
        gsap.set(rise, { opacity: 0, y: 28 });
        gsap.set(clips, { clipPath: "inset(100% 0% 0% 0%)" });

        const tl = gsap.timeline({ paused: true });
        tl.to(words, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.06 }, 0)
          .to(clips, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "expo.inOut", stagger: 0.09 }, 0.05)
          .to(rise, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.06 }, 0.15);
        counts.forEach((el) => {
          const n = { v: 0 };
          const end = Number(el.dataset.count);
          el.textContent = "0";
          tl.to(n, { v: end, duration: 1.6, ease: "power3.out", onUpdate: () => (el.textContent = String(Math.round(n.v))) }, 0.3);
        });

        ScrollTrigger.create({ trigger: frame, start: "top 72%", once: true, onEnter: () => tl.play() });
      });
    });
    return () => mm.revert();
  });

  return null;
}
