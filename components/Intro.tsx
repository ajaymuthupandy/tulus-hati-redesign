"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contact, intro } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Intro() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Words light up as the frame scrolls into place.
        gsap.fromTo(
          ".intro-word",
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 20%", scrub: 0.6 },
          },
        );
        gsap.utils.toArray<HTMLElement>(".intro-parallax img").forEach((img, i) => {
          gsap.fromTo(
            img,
            { yPercent: -5 - i * 2 },
            { yPercent: 5 + i * 2, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="welcome" aria-label="Welcome" className="frame bg-paper pb-0">
      <div className="shell grid min-h-0 flex-1 grid-cols-12 gap-x-[var(--gutter)] gap-y-[clamp(12px,2.2svh,24px)] pb-[var(--frame-y)]">
        <div className="intro-parallax relative col-span-5 hidden overflow-hidden md:block" data-reveal="clip">
          <Image src={intro.photo.src} alt={intro.photo.alt} fill placeholder="blur" sizes="(min-width: 768px) 60vw, 100vw" className="scale-[1.18] object-cover" />
        </div>

        <div className="col-span-12 flex min-h-0 flex-col gap-[clamp(12px,2.4svh,28px)] md:col-span-7">
          <p className="t-heading font-light leading-[1.3] md:indent-[3em]">
            {intro.statement.split(" ").map((w, i) => (
              <span key={i} className="intro-word">
                {w}{" "}
              </span>
            ))}
          </p>
          <p data-reveal className="t-small max-w-[44ch] text-ink-soft">
            {intro.note}
          </p>

          <div className="grid min-h-[150px] flex-1 grid-cols-2 gap-2">
            {intro.pair.map((p) => (
              <figure key={p.caption} className="intro-parallax group relative overflow-hidden" data-reveal="clip">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 30vw, 50vw"
                  className="scale-[1.18] object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.26]"
                />
                <div className="scrim-top absolute inset-x-0 top-0 h-1/2" aria-hidden />
                <figcaption className="t-small absolute inset-x-0 top-0 p-3 font-medium text-paper md:p-4">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 bg-cream md:grid-cols-4">
        {intro.facts.map((f) => (
          <div key={f.label} data-reveal className="flex flex-col gap-1 px-[var(--gutter)] py-[clamp(12px,2.6svh,32px)]">
            <p className="t-display font-medium leading-none tracking-[-0.02em] text-forest tabular-nums" data-count={f.value}>
              {f.value}
            </p>
            <p className="t-small leading-snug text-ink-soft">{f.label}</p>
          </div>
        ))}
        <a
          href={contact.whatsapp}
          target="_blank"
          rel="noopener"
          data-reveal
          className="group flex flex-col justify-between gap-1 bg-forest px-[var(--gutter)] py-[clamp(12px,2.6svh,32px)] text-paper transition-colors duration-500 hover:bg-forest-deep"
        >
          <span className="t-heading flex items-center justify-between font-medium leading-tight">
            Book a stay
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-2">→</span>
          </span>
          <span className="t-small text-paper/80">Rooms for couples, families and groups.</span>
        </a>
      </div>
    </section>
  );
}
