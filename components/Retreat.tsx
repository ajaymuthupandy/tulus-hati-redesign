"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { contact, retreat } from "@/lib/content";
import SplitWords from "./ui/SplitWords";

const STEP_MS = 4200;

export default function Retreat() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [slide, setSlide] = useState(0);

  // Walk through the amenities on its own while the frame is on screen and the pointer is elsewhere.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const playing = visible && !hovering;
  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % retreat.rows.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [active, playing]);

  return (
    <section ref={root} id="retreats" aria-labelledby="retreats-title" className="frame bg-forest text-paper">
      <div className="shell mb-[clamp(14px,2.6svh,32px)] grid grid-cols-12 items-end gap-x-[var(--gutter)] gap-y-3">
        <h2 id="retreats-title" data-split className="display t-display col-span-12 md:col-span-7">
          <SplitWords text={retreat.title} />
        </h2>
        <div data-reveal className="col-span-12 md:col-span-5 md:justify-self-end">
          <a href={contact.whatsappRetreat} target="_blank" rel="noopener" className="btn btn-sage">
            Plan your retreat <span className="arrow" aria-hidden>→</span>
          </a>
        </div>
      </div>

      {/* Desktop: the photograph follows the active amenity */}
      <div className="shell hidden min-h-0 flex-1 grid-cols-12 gap-x-[var(--gutter)] md:grid">
        <div className="relative col-span-5 overflow-hidden" data-reveal="clip">
          {retreat.rows.map((r, i) => (
            <Image
              key={r.title}
              src={r.src}
              alt={r.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 65vw, 100vw"
              className={`object-cover transition-[opacity,transform,clip-path] duration-[1000ms] ease-[var(--ease-out-expo)] ${
                i === active ? "scale-100 opacity-100 [clip-path:inset(0%_0%_0%_0%)]" : "scale-[1.08] opacity-0 [clip-path:inset(0%_0%_0%_100%)]"
              }`}
            />
          ))}
        </div>

        <ul className="col-span-7 flex min-h-0 flex-col gap-1" onMouseLeave={() => setHovering(false)}>
          {retreat.rows.map((r, i) => {
            const on = i === active;
            return (
              <li
                key={r.title}
                data-reveal
                tabIndex={0}
                onMouseEnter={() => {
                  setHovering(true);
                  setActive(i);
                }}
                onFocus={() => setActive(i)}
                className="relative flex min-h-0 flex-1 cursor-default flex-col justify-center overflow-hidden px-[clamp(16px,2vw,28px)] outline-offset-[-3px]"
              >
                {/* The active row fills like a timer; on hover it is simply full */}
                <span
                  key={`${i}-${on}-${active}`}
                  aria-hidden
                  className={`absolute inset-0 origin-left bg-forest-deep ${
                    on ? (hovering ? "scale-x-100" : "animate-[progress_4.2s_linear_forwards]") : "scale-x-0"
                  }`}
                />
                <span className="relative flex items-baseline justify-between gap-6">
                  <span className={`t-heading font-medium transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] ${on ? "translate-x-2" : "opacity-55"}`}>
                    {r.title}
                  </span>
                  <span aria-hidden className={`text-sage transition-[opacity,transform] duration-500 ${on ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}`}>
                    →
                  </span>
                </span>
                <span className={`t-body relative mt-0.5 max-w-[46ch] text-paper/90 transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] ${on ? "translate-x-2" : "opacity-55"}`}>
                  {r.text}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Phone: one card per amenity, swiped */}
      <ul
        className="no-scrollbar flex min-h-0 flex-1 snap-x snap-mandatory gap-2 overflow-x-auto px-[var(--gutter)] md:hidden"
        aria-label="Retreat amenities"
        onScroll={(e) => {
          const el = e.currentTarget;
          setSlide(Math.round(el.scrollLeft / (el.scrollWidth / retreat.rows.length)));
        }}
      >
        {retreat.rows.map((r) => (
          <li key={r.title} className="flex w-[84vw] shrink-0 snap-center flex-col bg-forest-deep">
            <div className="relative min-h-[180px] flex-1 overflow-hidden">
              <Image src={r.src} alt={r.alt} fill placeholder="blur" sizes="84vw" className="object-cover" />
            </div>
            <div className="p-4">
              <p className="t-heading font-medium">{r.title}</p>
              <p className="t-body mt-1 text-paper/90">{r.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="shell flex gap-1.5 pt-3 md:hidden" aria-hidden>
        {retreat.rows.map((r, i) => (
          <span key={r.title} className={`h-1.5 rounded-full transition-[width,background-color] duration-500 ${i === slide ? "w-8 bg-sage" : "w-1.5 bg-paper/30"}`} />
        ))}
      </div>
    </section>
  );
}
