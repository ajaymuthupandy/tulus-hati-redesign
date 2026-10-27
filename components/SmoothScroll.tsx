"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let programmatic = false;

export function navHeight() {
  if (typeof window === "undefined") return 0;
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 0;
}

export function getLenis() {
  return lenis;
}

/** Whole-pixel scroll position at which an element's top meets the nav's bottom edge. */
function landingY(el: HTMLElement) {
  const current = lenis ? lenis.scroll : window.scrollY;
  return Math.round(el.getBoundingClientRect().top + current - navHeight());
}

/** Frame edges the page settles on: every section's landing point, plus the bottom of anything taller than a frame. */
function snapPoints() {
  const frame = window.innerHeight - navHeight();
  const points = [0];
  document.querySelectorAll<HTMLElement>("main > section, body > footer").forEach((s) => {
    const y = landingY(s);
    points.push(y);
    if (s.offsetHeight > frame + 2) points.push(y + s.offsetHeight - frame);
  });
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return points.filter((p) => p >= 0 && p <= max + 1);
}

/** Scrolls so the section's top edge sits exactly on the nav's bottom edge. */
export function scrollToSection(id: string) {
  const el = id === "top" ? null : document.getElementById(id);
  if (id !== "top" && !el) return;
  const y = el ? landingY(el) : 0;
  if (lenis) {
    programmatic = true;
    lenis.scrollTo(y, {
      duration: 1.3,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      onComplete: () => {
        programmatic = false;
      },
    });
  } else {
    window.scrollTo({ top: y, behavior: "smooth" });
  }
  history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
}

export function stopScroll(stop: boolean) {
  if (!lenis) return;
  if (stop) lenis.stop();
  else lenis.start();
}

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // When scrolling comes to rest near a frame edge, glide onto it so a whole section fills the screen.
    let rest = 0;
    const settle = () => {
      if (!lenis || programmatic || lenis.isStopped) return;
      const y = lenis.scroll;
      const frame = window.innerHeight - navHeight();
      const best = snapPoints().reduce((a, p) => (Math.abs(p - y) < Math.abs(a - y) ? p : a), Infinity);
      const d = Math.abs(best - y);
      if (d > 0.5 && d < frame * 0.3) {
        programmatic = true;
        lenis.scrollTo(best, { duration: 0.7, easing: (t) => 1 - Math.pow(1 - t, 3), onComplete: () => (programmatic = false) });
      }
    };
    lenis.on("scroll", () => {
      window.clearTimeout(rest);
      rest = window.setTimeout(settle, 160);
    });

    // Land on a hash target exactly.
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) requestAnimationFrame(() => lenis?.scrollTo(landingY(el), { immediate: true }));
    }

    return () => {
      window.clearTimeout(rest);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
