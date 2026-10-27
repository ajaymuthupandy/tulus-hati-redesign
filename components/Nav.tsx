"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contact, nav } from "@/lib/content";
import { navHeight, scrollToSection, stopScroll } from "./SmoothScroll";
import RollText from "./ui/RollText";

gsap.registerPlugin(ScrollTrigger);

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];
    triggers.push(
      ScrollTrigger.create({
        trigger: "#hero",
        start: () => `bottom ${navHeight() + 1}px`,
        onEnter: () => setSolid(true),
        onLeaveBack: () => setSolid(false),
      }),
    );
    for (const { id } of nav) {
      triggers.push(
        ScrollTrigger.create({
          trigger: `#${id}`,
          start: () => `top ${navHeight() + 2}px`,
          end: () => `bottom ${navHeight() + 2}px`,
          onToggle: (self) => self.isActive && setActive(id),
          onLeaveBack: () => id === nav[0].id && setActive(""),
        }),
      );
    }
    // The sun-circle in the logo fills as the page is read.
    const ring = gsap.fromTo(
      ".nav-ring",
      { strokeDashoffset: 138.2 },
      { strokeDashoffset: 0, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
    );
    return () => {
      triggers.forEach((t) => t.kill());
      ring.scrollTrigger?.kill();
      ring.kill();
    };
  }, []);

  useEffect(() => {
    stopScroll(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Let the sheet start closing before the scroll begins.
    requestAnimationFrame(() => scrollToSection(id));
  };

  const light = !solid && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] transition-colors duration-500 ${
          light ? "bg-transparent text-paper" : open ? "bg-transparent text-paper" : "bg-paper text-ink"
        }`}
      >
        {light && <div className="scrim-top pointer-events-none absolute inset-0 -z-10 h-[140%]" aria-hidden />}
        <nav className="shell flex h-full items-center justify-between gap-6" aria-label="Main">
          <a href="#top" onClick={go("top")} className="group flex shrink-0 items-center gap-3" aria-label="Tulus Hati, back to top">
            <span className="relative grid size-11 place-items-center">
              <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
                <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2" />
                <circle className="nav-ring" cx="24" cy="24" r="22" fill="none" stroke="var(--color-sage-deep)" strokeWidth="2" strokeDasharray="138.2" strokeDashoffset="138.2" strokeLinecap="round" />
              </svg>
              <Image src="/logo-mark.png" alt="" width={40} height={37} className="h-6 w-auto transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-[-24deg]" priority />
            </span>
            <span className="wordmark t-small">Tulus Hati</span>
          </a>

          <ul className="hidden items-center gap-[clamp(18px,2.2vw,36px)] nav:flex">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={go(id)}
                  aria-current={active === id ? "true" : undefined}
                  className="roll-host relative flex items-center gap-2 py-2 t-small font-medium"
                >
                  <span
                    aria-hidden
                    className={`size-1.5 rounded-full bg-current transition-[opacity,transform] duration-500 ${active === id ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                  />
                  <RollText>{label}</RollText>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={contact.whatsapp} target="_blank" rel="noopener" className={`btn hidden h-11 px-5 sm:inline-flex ${light || open ? "btn-sage" : "btn-forest"}`}>
              Book now <span className="arrow" aria-hidden>→</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-sheet"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid size-11 place-items-center nav:hidden"
            >
              <span className={`absolute h-[2px] w-6 bg-current transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-[2px] w-6 bg-current transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-sheet"
            className="fixed inset-0 z-40 flex h-svh flex-col bg-forest-deep pt-[var(--nav-h)] text-paper nav:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="shell flex flex-1 flex-col justify-center gap-[1.2svh]">
              {nav.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a href={`#${id}`} onClick={go(id)} className="flex items-baseline justify-between py-1 text-[clamp(34px,6.4svh,56px)] font-medium leading-tight">
                    {label}
                    <span className={`size-2 rounded-full bg-sage transition-opacity ${active === id ? "opacity-100" : "opacity-0"}`} aria-hidden />
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="shell grid gap-4 pb-[max(24px,env(safe-area-inset-bottom))] t-small text-paper/85"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={`tel:+${contact.phoneRaw}`}>{contact.phone}</a>
              </div>
              <a href={contact.whatsapp} target="_blank" rel="noopener" className="btn btn-sage w-full">
                Book on WhatsApp <span className="arrow" aria-hidden>→</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
