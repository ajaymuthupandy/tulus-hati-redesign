"use client";

import { useState } from "react";
import Image from "next/image";
import { rooms } from "@/lib/content";
import SplitWords from "./ui/SplitWords";

const WEIGHTS = [5, 2, 3, 2, 3];

export default function Stay() {
  const [active, setActive] = useState(0);
  const [slide, setSlide] = useState(0);

  return (
    <section id="stay" aria-labelledby="stay-title" className="frame bg-paper pb-0 md:pb-0">
      <div className="shell mb-[clamp(14px,2.6svh,32px)] grid grid-cols-12 items-end gap-x-[var(--gutter)] gap-y-3">
        <h2 id="stay-title" data-split className="display t-display col-span-12 md:col-span-7">
          <SplitWords text="Eight garden rooms" />
        </h2>
      </div>

      {/* Desktop: one folded view of unequal panels that open under the pointer */}
      <div className="hidden min-h-[260px] flex-1 md:flex" data-reveal="clip" onMouseLeave={() => setActive(0)}>
        {rooms.map((r, i) => {
          const on = i === active;
          return (
            <figure
              key={r.title}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-label={`${r.title}. ${r.text}`}
              className="relative min-w-0 cursor-pointer overflow-hidden outline-offset-[-4px] transition-[flex-grow] duration-700 ease-[var(--ease-out-expo)]"
              style={{ flexGrow: on ? 7 : WEIGHTS[i], flexBasis: 0 }}
            >
              <Image
                src={r.src}
                alt={r.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 75vw, 100vw"
                className={`object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] ${on ? "scale-100" : "scale-[1.1]"}`}
              />
              <div className={`absolute inset-0 bg-forest-deep transition-opacity duration-700 ${on ? "opacity-0" : "opacity-25"}`} aria-hidden />
              <div className={`scrim-top absolute inset-x-0 top-0 h-1/2 transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`} aria-hidden />
              <figcaption
                className={`absolute inset-x-0 top-0 p-[clamp(18px,2vw,28px)] text-paper transition-[opacity,transform,visibility] duration-700 ease-[var(--ease-out-expo)] ${
                  on ? "visible translate-y-0 opacity-100 delay-200" : "invisible -translate-y-6 opacity-0"
                }`}
              >
                <span className="t-heading block whitespace-nowrap font-medium leading-tight">{r.title}</span>
                <span className="t-body mt-1 block max-w-[34ch] text-paper/90">{r.text}</span>
              </figcaption>
              {/* Folded panels show their name standing on its side */}
              <span
                aria-hidden
                className={`t-small absolute top-5 left-1/2 origin-center -translate-x-1/2 whitespace-nowrap font-medium text-paper transition-[opacity,visibility] duration-500 [writing-mode:vertical-rl] rotate-180 ${
                  on ? "invisible opacity-0" : "visible opacity-100"
                }`}
              >
                {r.title}
              </span>
            </figure>
          );
        })}
      </div>

      {/* Phone: a swipe row that fills the frame, with a position marker */}
      <ul
        className="no-scrollbar flex min-h-0 flex-1 snap-x snap-mandatory gap-2 overflow-x-auto px-[var(--gutter)] md:hidden"
        aria-label="Rooms and spaces"
        onScroll={(e) => {
          const el = e.currentTarget;
          setSlide(Math.round(el.scrollLeft / (el.scrollWidth / rooms.length)));
        }}
      >
        {rooms.map((r) => (
          <li key={r.title} className="flex w-[84vw] shrink-0 snap-center flex-col">
            <p className="t-heading font-medium">{r.title}</p>
            <p className="t-body mb-3 mt-1 text-ink-soft">{r.text}</p>
            <div className="relative min-h-[200px] flex-1 overflow-hidden">
              <Image src={r.src} alt={r.alt} fill placeholder="blur" sizes="84vw" className="object-cover" />
            </div>
          </li>
        ))}
      </ul>
      <div className="shell flex gap-1.5 py-[var(--frame-y)] md:hidden" aria-hidden>
        {rooms.map((r, i) => (
          <span key={r.title} className={`h-1.5 rounded-full transition-[width,background-color] duration-500 ${i === slide ? "w-8 bg-forest" : "w-1.5 bg-sage"}`} />
        ))}
      </div>
    </section>
  );
}
