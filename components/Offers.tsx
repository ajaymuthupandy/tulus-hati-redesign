"use client";

import { useState } from "react";
import Image from "next/image";
import { contact, offers } from "@/lib/content";
import SplitWords from "./ui/SplitWords";

const ask = (title: string) =>
  `https://wa.me/${contact.phoneRaw}?text=${encodeURIComponent(`Hi Tulus Hati, I’d like to know more about ${title.toLowerCase()}.`)}`;

export default function Offers() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="offers" aria-labelledby="offers-title" className="frame bg-paper">
      <div className="shell mb-[clamp(14px,2.6svh,32px)] flex flex-wrap items-end justify-between gap-3">
        <h2 id="offers-title" data-split className="display t-display">
          <SplitWords text="Our offers" />
        </h2>
        <p data-reveal className="t-small text-ink-soft">
          Choose an offer to ask us on WhatsApp.
        </p>
      </div>

      {/* Five even columns share the frame: picture above, words below, nothing laid over the photographs.
          The cards share one row for pictures and one for words (subgrid), so every picture is the same size
          even when a title wraps. */}
      <ul
        className="shell grid min-h-0 flex-1 grid-rows-5 gap-[clamp(8px,1.6svh,24px)] md:grid-cols-5 md:grid-rows-[minmax(0,1fr)_auto] md:gap-x-[var(--gutter)] md:gap-y-0"
        onMouseLeave={() => setActive(null)}
      >
        {offers.map((o, i) => {
          const on = active === i;
          const dim = active !== null && !on;
          return (
            <li key={o.title} className="flex min-h-0 md:row-span-2 md:grid md:grid-rows-subgrid">
              <a
                href={ask(o.title)}
                target="_blank"
                rel="noopener"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="grid w-full grid-cols-[38%_1fr] items-center gap-4 outline-offset-4 md:row-span-2 md:grid-cols-1 md:grid-rows-subgrid md:items-stretch md:gap-0"
              >
                <span className="relative h-full min-h-0 overflow-hidden" data-reveal="clip">
                  <Image
                    src={o.src}
                    alt={o.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 768px) 60vw, 50vw"
                    className={`object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] ${on ? "scale-100" : "scale-[1.08]"}`}
                  />
                </span>

                {/* Only the words step back while another offer is chosen; the photographs keep their colour.
                    The fade sits on an inner span because the reveal writes its own opacity on the outer one. */}
                <span data-reveal className="block min-w-0 md:pt-[clamp(10px,2svh,20px)]">
                  <span className={`block transition-opacity duration-500 ${dim ? "md:opacity-45" : ""}`}>
                    <span className="t-small hidden items-center justify-between gap-3 text-ink-soft tabular-nums md:flex">
                      {String(i + 1).padStart(2, "0")}
                      <span
                        aria-hidden
                        className={`hidden size-9 place-items-center rounded-full border text-[16px] transition-[transform,background-color,border-color,color] duration-500 ease-[var(--ease-out-expo)] md:grid ${
                          on ? "rotate-0 border-sage bg-sage text-forest-deep" : "-rotate-45 border-ink/20 text-ink"
                        }`}
                      >
                        →
                      </span>
                    </span>
                    <span className="block text-[clamp(18px,min(1.6vw,3.2svh),26px)] font-medium leading-[1.15] text-ink text-balance md:mt-1">
                      {o.title}
                    </span>
                    {/* A line draws under the active offer */}
                    <span
                      aria-hidden
                      className={`mt-2 hidden h-px origin-left bg-forest transition-transform duration-700 ease-[var(--ease-out-expo)] md:block ${on ? "scale-x-100" : "scale-x-0"}`}
                    />
                    <span className="t-small mt-1 block text-ink-soft md:mt-2">{o.text}</span>
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
