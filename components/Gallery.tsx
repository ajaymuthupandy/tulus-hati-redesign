"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { gallery, galleryCats } from "@/lib/content";
import SplitWords from "./ui/SplitWords";

type Cat = (typeof galleryCats)[number];

// Frame-sized walls. Desktop: 6 columns × 2 rows. Phone: 2 columns × 3 rows.
// Each layout closes into whole rows, so the wall never has holes. Position 0 is the featured slot.
const DESKTOP: Record<number, [number, number][]> = {
  8: [[2, 2], [1, 1], [1, 1], [1, 1], [1, 1], [2, 1], [1, 1], [1, 1]],
  6: [[2, 2], [2, 1], [1, 1], [1, 1], [2, 1], [2, 1]],
  5: [[2, 2], [1, 2], [2, 2], [1, 1], [1, 1]],
  4: [[2, 2], [2, 2], [2, 1], [2, 1]],
};
const PHONE: Record<number, number[]> = { 5: [2, 1, 1, 1, 1], 4: [2, 1, 1, 2] };
const COL_MD = { 1: "md:col-span-1", 2: "md:col-span-2" } as const;
const ROW_MD = { 1: "md:row-span-1", 2: "md:row-span-2" } as const;
const COL = { 1: "col-span-1", 2: "col-span-2" } as const;

function tileClass(i: number, n: number) {
  const d = (DESKTOP[n] ?? DESKTOP[8])[i] ?? [1, 1];
  const m = (PHONE[Math.min(n, 5)] ?? PHONE[5])[i];
  return `${m ? COL[m as 1 | 2] : "hidden md:block"} ${COL_MD[d[0] as 1 | 2]} ${ROW_MD[d[1] as 1 | 2]}`;
}

const PER_PAGE = 8;
const SPOT_MS = 5000;
const EASE = [0.76, 0, 0.24, 1] as const;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const itemsFor = (c: Cat) => (c === "All" ? gallery : gallery.filter((g) => g.cat === c));

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const [cat, setCat] = useState<Cat>("All");
  const [page, setPage] = useState(0);
  const [order, setOrder] = useState<number[]>(() => range(Math.min(PER_PAGE, gallery.length)));
  const [hovered, setHovered] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [beat, setBeat] = useState(0); // restarts the spotlight timer
  const spot = useRef(1);

  const items = useMemo(() => itemsFor(cat), [cat]);
  const pages = Math.ceil(items.length / PER_PAGE);
  const pageItems = items.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
  const wall = order.map((i) => pageItems[i]).filter(Boolean);

  const show = (c: Cat, p: number) => {
    const n = itemsFor(c).slice(p * PER_PAGE, p * PER_PAGE + PER_PAGE).length;
    setCat(c);
    setPage(p);
    setOrder(range(n));
    spot.current = 1;
    setBeat((b) => b + 1);
  };

  // A photograph moves into the featured slot; the one there takes its place.
  const feature = useCallback((pos: number) => {
    if (pos <= 0) return;
    setOrder((o) => {
      const n = [...o];
      [n[0], n[pos]] = [n[pos], n[0]];
      return n;
    });
    setBeat((b) => b + 1);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Spotlight: while the wall is on screen and the pointer is elsewhere, the next photograph steps forward.
  const playing = visible && hovered === null && wall.length > 1;
  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => {
      feature(spot.current);
      spot.current = (spot.current % (wall.length - 1)) + 1;
    }, SPOT_MS);
    return () => window.clearTimeout(t);
  }, [playing, beat, wall.length, feature]);

  return (
    <section ref={root} id="gallery" aria-labelledby="gallery-title" className="frame bg-paper pb-1 md:pb-1">
      <div className="shell mb-[clamp(10px,2svh,24px)] flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h2 id="gallery-title" data-split className="display t-display">
          <SplitWords text="Life at Tulus Hati" />
        </h2>
        <div data-reveal className="flex flex-wrap items-center gap-1">
          <div role="group" aria-label="Filter photographs" className="contents">
            {galleryCats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => show(c, 0)}
                aria-pressed={cat === c}
                className={`t-small relative h-10 px-2.5 font-medium transition-colors duration-300 sm:px-3.5 ${cat === c ? "text-paper" : "bg-cream text-ink hover:bg-sage"}`}
              >
                {cat === c && <motion.span layoutId="chip" className="absolute inset-0 bg-forest" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
          {pages > 1 && (
            <div className="flex h-10 items-center bg-forest-deep text-paper sm:ml-1" role="group" aria-label="Pages of photographs">
              <button type="button" onClick={() => show(cat, (page - 1 + pages) % pages)} aria-label="Previous photographs" className="grid h-full w-9 place-items-center transition-colors hover:bg-forest">
                ‹
              </button>
              <span className="t-small min-w-[3.2em] text-center font-medium tabular-nums" aria-live="polite">
                {page + 1} / {pages}
              </span>
              <button type="button" onClick={() => show(cat, (page + 1) % pages)} aria-label="Next photographs" className="grid h-full w-9 place-items-center transition-colors hover:bg-forest">
                ›
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {wall[0] ? `Featured photo: ${wall[0].alt}` : ""}
      </p>

      <LayoutGroup>
        <ul
          className="grid min-h-0 flex-1 grid-cols-2 grid-rows-3 gap-1 md:grid-cols-6 md:grid-rows-2"
          onMouseLeave={() => setHovered(null)}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {wall.map((g, i) => {
              const featured = i === 0;
              const dim = hovered !== null && hovered !== i;
              return (
                <motion.li
                  layout
                  key={g.src.src}
                  className={`relative min-h-0 overflow-hidden ${tileClass(i, wall.length)}`}
                  initial={{ opacity: 0, clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
                  transition={{
                    layout: { duration: 0.9, ease: EASE },
                    default: { duration: 0.8, ease: EASE, delay: i * 0.06 },
                  }}
                >
                  <div data-reveal="clip" className="absolute inset-0">
                    <button
                      type="button"
                      onClick={() => feature(i)}
                      onMouseEnter={() => setHovered(i)}
                      onFocus={() => setHovered(i)}
                      onBlur={() => setHovered(null)}
                      aria-label={featured ? `Featured photo: ${g.alt}` : `Show larger: ${g.alt}`}
                      aria-current={featured || undefined}
                      className={`group absolute inset-0 outline-offset-[-4px] ${featured ? "cursor-default" : "cursor-zoom-in"}`}
                    >
                      {/* layout here keeps the photograph undistorted while its tile changes size */}
                      <motion.div
                        layout
                        transition={{ layout: { duration: 0.9, ease: EASE } }}
                        className={`absolute inset-0 transition-[opacity,filter] duration-500 ${dim ? "opacity-60 saturate-50" : "opacity-100"}`}
                      >
                        <Image
                          src={g.src}
                          alt={g.alt}
                          fill
                          placeholder="blur"
                          sizes={featured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                          className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]"
                        />
                      </motion.div>

                      {featured ? (
                        <>
                          <span className="t-small absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-forest-deep/85 px-4 py-2.5 text-left text-paper">
                            <span className="line-clamp-1">{g.alt}</span>
                            <span className="shrink-0 text-sage">{g.cat}</span>
                          </span>
                          {wall.length > 1 && (
                            <span
                              key={beat}
                              aria-hidden
                              className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-sage"
                              style={{
                                animation: `progress ${SPOT_MS}ms linear forwards`,
                                animationPlayState: playing ? "running" : "paused",
                              }}
                            />
                          )}
                        </>
                      ) : (
                        <>
                          <span className="t-small absolute inset-x-0 bottom-0 translate-y-full bg-forest-deep/85 px-3 py-2 text-left text-paper transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
                            <span className="line-clamp-1">{g.alt}</span>
                          </span>
                          <span
                            aria-hidden
                            className="absolute right-2.5 top-2.5 grid size-8 scale-75 place-items-center rounded-full bg-paper/90 text-[18px] leading-none text-forest-deep opacity-0 transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                          >
                            +
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </LayoutGroup>
    </section>
  );
}
