"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { about, contact } from "@/lib/content";
import SplitWords from "./ui/SplitWords";
import { useBaliTime } from "@/lib/useBaliTime";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function About() {
  const root = useRef<HTMLElement>(null);
  const time = useBaliTime();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".about-photo img",
          { yPercent: -7 },
          { yPercent: 7, ease: "none", scrollTrigger: { trigger: ".about-photo", start: "top bottom", end: "bottom top", scrub: true } },
        );
        gsap.to(".about-mark", {
          rotate: 40,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const facts = [
    { label: "Village", value: "Pejeng, Gianyar", short: true },
    { label: "To Ubud centre", value: "10 minutes" },
    { label: "Surroundings", value: "Rice fields" },
    { label: "Time in Bali", value: time ?? "WITA", live: true, short: true },
  ];

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="frame bg-paper">
      <div className="shell mb-[clamp(14px,2.6svh,32px)] grid grid-cols-12 items-end gap-x-[var(--gutter)] gap-y-3">
        <h2 id="about-title" data-split className="display t-display col-span-12 md:col-span-6">
          <SplitWords text={about.title} />
        </h2>
      </div>

      <div className="shell grid min-h-0 flex-1 grid-cols-1 grid-rows-[1fr_auto] gap-2 md:grid-cols-12 md:grid-rows-1">
        {/* Wide photograph with the story set into its corner */}
        <div className="relative flex min-h-0 flex-col overflow-hidden md:col-span-8 md:block">
          <div className="about-photo relative min-h-[110px] flex-1 overflow-hidden md:absolute md:inset-0" data-reveal="clip">
            <Image src={about.photo.src} alt={about.photo.alt} fill placeholder="blur" sizes="(min-width: 768px) 66vw, 100vw" className="scale-[1.16] object-cover" />
          </div>
          <p
            data-reveal
            className="t-body bg-paper pt-3 md:absolute md:right-0 md:top-0 md:w-[min(380px,46%)] md:p-6"
          >
            {about.overlay}
          </p>
        </div>

        {/* The circle: the logo’s sun, and the round buildings it stands for */}
        <div className="flex min-h-0 flex-col gap-2 md:col-span-4">
          <div className="hidden min-h-0 flex-1 flex-col overflow-hidden bg-forest p-5 md:flex" data-reveal="clip">
            <div className="grid min-h-0 flex-1 place-items-center">
              <Image src="/logo-mark.png" alt="" width={400} height={371} className="about-mark h-auto max-h-full w-[min(62%,240px)] object-contain" />
            </div>
            <a href={contact.maps} target="_blank" rel="noopener" className="link-line t-small self-start font-medium text-paper">
              Find us on the map →
            </a>
          </div>
          <dl className="grid grid-cols-2 gap-2">
            {facts.map((f) => (
              <div key={f.label} data-reveal className={`bg-cream px-4 py-[clamp(10px,1.8svh,16px)] ${f.short ? "" : "max-md:[@media(max-height:700px)]:hidden"}`}>
                <dt className="t-small text-ink-soft">{f.label}</dt>
                <dd className="t-body mt-0.5 flex items-center gap-2 font-medium tabular-nums">
                  {f.live && <span className="size-2 rounded-full bg-forest" aria-hidden />}
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
