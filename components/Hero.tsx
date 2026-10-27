"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contact, hero } from "@/lib/content";
import { scrollToSection } from "./SmoothScroll";
import FitText from "./ui/FitText";
import { onReady } from "./Preloader";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SLIDE_MS = 6500;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  // `prev` keeps zooming while it fades out, so it never snaps back in view.
  const [{ index, prev }, setSlide] = useState({ index: 0, prev: -1 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setSlide((s) => ({ index: (s.index + 1) % hero.length, prev: s.index })), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [index]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Signature move: the view opens like a shutter while the photograph settles.
        // It waits for the opening curtain to lift.
        const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut" } });
        tl.fromTo(".hero-shutter", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3 })
          .fromTo(".hero-settle", { scale: 1.12 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.1)
          .fromTo(".hero-letter", { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1.1, stagger: 0.045, ease: "expo.out" }, 0.75)
          .fromTo(".hero-rise", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "expo.out" }, 1.0);
        const off = onReady(() => tl.play());

        // Scroll away: the picture sinks slower than the page.
        gsap.to(".hero-settle-wrap", {
          yPercent: 14,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-name", {
          yPercent: -40,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        return off;
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const word = "Tulus Hati";

  return (
    <section ref={root} id="hero" className="relative h-svh min-h-[600px] overflow-hidden bg-forest-deep text-paper">
      <div className="hero-shutter absolute inset-0">
        <div className="hero-settle-wrap absolute inset-0">
          <div className="hero-settle absolute inset-0">
            {hero.map((s, i) => (
              <div
                key={s.label}
                className="absolute inset-0 transition-opacity duration-[1600ms] ease-in-out"
                style={{ opacity: i === index ? 1 : 0 }}
                aria-hidden={i !== index}
              >
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  priority={i === 0}
                  placeholder="blur"
                  sizes="100vw"
                  className={`object-cover ${i === index || i === prev ? "animate-[kenburns_9s_ease-out_forwards]" : ""}`}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="scrim-bottom absolute inset-0" aria-hidden />
      </div>

      <div className="shell absolute inset-x-0 bottom-0 pb-[clamp(14px,2vw,26px)]">
        <h1 aria-label="Tulus Hati Ubud Retreat" className="hero-name overflow-hidden pb-[0.02em]">
          <FitText className="wordmark text-paper">
            {word.split("").map((ch, i) => (
              <span key={i} className="hero-letter inline-block" aria-hidden>
                {ch === " " ? " " : ch}
              </span>
            ))}
          </FitText>
        </h1>
        <div className="mt-[clamp(14px,2.4vh,28px)] flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[640px]">
            <p className="hero-rise t-heading font-normal leading-[1.1]">
              Be happy, be healthy,
              <br />
              be yourself.
            </p>
            <p className="hero-rise mt-3 max-w-[46ch] t-body text-paper/85">
              A private boutique retreat in Pejeng, ten minutes from Ubud, Bali.
            </p>
          </div>

          <div className="hero-rise">
            <div className="flex flex-wrap items-center gap-3">
              <a href={contact.whatsapp} target="_blank" rel="noopener" className="btn btn-sage">
                Book a stay <span className="arrow" aria-hidden>→</span>
              </a>
              <a
                href="#retreats"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("retreats");
                }}
                className="btn bg-paper/10 text-paper hover:bg-paper hover:text-ink"
              >
                Host a retreat
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
