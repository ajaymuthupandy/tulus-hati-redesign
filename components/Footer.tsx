"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contact, footerBg, nav, strip } from "@/lib/content";
import { useBaliTime } from "@/lib/useBaliTime";
import { getLenis, scrollToSection } from "./SmoothScroll";
import FitText from "./ui/FitText";
import RollText from "./ui/RollText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ICONS = {
  pin: <><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></>,
  facebook: <path d="M14.5 21v-7.5h2.6l.4-3.2h-3V8.4c0-.9.3-1.6 1.6-1.6h1.6V4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.3H8.7v3.2h2.6V21" />,
  whatsapp: <><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5z" /><path d="M9 8.6c.4 2.6 2.3 4.6 5 5.3l1.1-1.1 1.7.8-.4 1.5c-3.8.1-7.4-3.4-7.3-7.2l1.5-.4.8 1.7z" /></>,
};

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="mt-[0.2em] size-4 shrink-0 text-sage" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

const PHOTO_SECONDS = 60 / strip.length; // one photograph's worth of the ribbon

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const time = useBaliTime();
  const [paused, setPaused] = useState(false);
  const [quarter, setQuarter] = useState(0);
  const loopRef = useRef<gsap.core.Tween | null>(null);

  // Arrows step the ribbon by one photograph, then let it drift on.
  const nudge = (d: number) => {
    const loop = loopRef.current;
    if (!loop) return;
    loop.pause();
    gsap.to(loop, {
      totalTime: loop.totalTime() + d * PHOTO_SECONDS,
      duration: 0.9,
      ease: "power3.inOut",
      overwrite: true,
      onComplete: () => {
        loop.resume();
      },
    });
  };

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection(id);
  };

  useGSAP(
    () => {
      // A ribbon of the place that drifts on its own and leans into the direction of scroll.
      let last = -1;
      const loop = gsap.to(".ft-track", {
        xPercent: -50,
        ease: "none",
        duration: 60,
        repeat: -1,
        onUpdate: () => {
          const q = Math.floor(loop.progress() * 4) % 4;
          if (q !== last) setQuarter((last = q));
        },
      });
      loop.totalTime(60 * 50); // headroom so scrolling up can run it backwards
      loopRef.current = loop;

      // The terraces behind the closing line settle as the footer arrives.
      gsap.fromTo(
        ".ft-bg",
        { yPercent: -10 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true } },
      );
      const lenis = getLenis();
      const onScroll = ({ velocity }: { velocity: number }) => {
        if (Math.abs(velocity) < 0.2) return;
        const dir = velocity < 0 ? -1 : 1;
        gsap.to(loop, { timeScale: dir * Math.min(1 + Math.abs(velocity) / 6, 6), duration: 0.2, overwrite: true });
        gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: "power2.out" });
      };
      lenis?.on("scroll", onScroll);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".ft-letter",
          { yPercent: 105 },
          { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: ".ft-name", start: "top 98%", once: true } },
        );
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        loop.pause();
      });
      return () => {
        lenis?.off("scroll", onScroll);
        mm.revert();
      };
    },
    { scope: root },
  );

  useGSAP(
    () => {
      const loop = gsap.getTweensOf(".ft-track")[0];
      if (loop) gsap.to(loop, { timeScale: paused ? 0.12 : 1, duration: 0.8, ease: "power2.out" });
    },
    { dependencies: [paused], scope: root },
  );

  return (
    <footer ref={root} className="frame relative isolate gap-[clamp(12px,2.4svh,28px)] overflow-hidden bg-forest-deep text-paper">
      {/* Background: misty terraces behind the closing line, dark forest below */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="ft-bg absolute inset-x-0 -top-[10%] h-[75%]">
          <Image src={footerBg.src} alt="" fill sizes="100vw" className="object-cover object-[50%_35%] opacity-70 [filter:saturate(0.55)_brightness(0.6)]" />
        </div>
        <div className="absolute inset-0 bg-forest-deep/55" />
        {/* taste-skill-ignore: neutral scrim fading the photograph into the ground */}
        <div className="ft-fade absolute inset-0" />
      </div>

      {/* Closing line and the two ways to reach us */}
      <div className="shell flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <p className="t-display max-w-[16ch] font-medium leading-[1.05]">Come home to the rice fields.</p>
        <div className="flex flex-col gap-3 md:items-end">
          <p className="t-small flex items-center gap-2 text-paper/85">
            <span className="size-2 rounded-full bg-sage" aria-hidden />
            {time ? `${time} in Pejeng right now` : "Pejeng, Bali"}
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={contact.whatsapp} target="_blank" rel="noopener" className="btn btn-sage">
              Book on WhatsApp <span className="arrow" aria-hidden>→</span>
            </a>
            <a href={`mailto:${contact.email}`} className="btn bg-paper/10 text-paper hover:bg-paper hover:text-ink">
              Email us
            </a>
          </div>
        </div>
      </div>

      {/* Ribbon of photographs; hover slows it down */}
      <div
        className="relative min-h-[64px] flex-1 overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="ft-track absolute inset-y-0 left-0 flex gap-1.5">
          {[0, 1].map((copy) =>
            strip.map((p, i) => (
              <div
                key={`${copy}-${i}`}
                aria-hidden={copy === 1}
                className={`group relative h-full shrink-0 overflow-hidden ${i % 3 === 1 ? "aspect-[3/2]" : "aspect-[4/5]"}`}
              >
                <Image
                  src={p.src}
                  alt={copy === 1 ? "" : p.alt}
                  fill
                  sizes="(min-width: 768px) 24vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-110"
                />
              </div>
            )),
          )}
        </div>
      </div>

      {/* Ribbon position and steps */}
      <div className="shell -mt-[clamp(4px,1svh,12px)] flex items-center justify-between max-md:[@media(max-height:760px)]:hidden">
        <span className="w-[72px]" aria-hidden />
        <div className="flex gap-2" aria-hidden>
          {[0, 1, 2, 3].map((d) => (
            <span key={d} className={`size-1.5 rounded-full transition-colors duration-500 ${d === quarter ? "bg-sage" : "bg-paper/25"}`} />
          ))}
        </div>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => nudge(d)}
              aria-label={d < 0 ? "Previous photographs" : "Next photographs"}
              className="grid size-8 place-items-center rounded-full border border-paper/30 text-[14px] transition-colors duration-300 hover:border-sage hover:bg-sage hover:text-forest-deep"
            >
              {d < 0 ? "\u2039" : "\u203a"}
            </button>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="shell">
      {/* taste-skill-ignore: divider lines requested in the footer mockup */}<div className="ft-cols t-small grid grid-cols-2 gap-x-6 gap-y-4 border-t border-paper/15 pt-[clamp(12px,2.4svh,24px)] md:grid-cols-4 md:gap-x-0 md:divide-x md:divide-paper/15">
        <div className="max-md:[@media(max-height:700px)]:hidden">
          <p className="mb-1 font-medium text-sage">Visit</p>
          <address className="flex gap-2.5 not-italic text-paper/90">
            <Icon name="pin" />
            <span>
              {contact.address[0]},
              <br />
              {contact.address[1]}
              <br />
              <a className="link-line" href={contact.maps} target="_blank" rel="noopener">Get directions →</a>
            </span>
          </address>
        </div>
        <div className="max-md:[@media(max-height:760px)]:hidden">
          <p className="mb-1 font-medium text-sage">Talk to us</p>
          <a className="link-line flex w-fit gap-2.5 break-all text-paper/90" href={`mailto:${contact.email}`}><Icon name="mail" />{contact.email}</a>
          <a className="link-line mt-1 flex w-fit gap-2.5 text-paper/90" href={`tel:+${contact.phoneRaw}`}><Icon name="phone" />{contact.phone}</a>
        </div>
        <nav aria-label="Footer" className="max-md:[@media(max-height:760px)]:hidden">
          <p className="mb-1 font-medium text-sage">Explore</p>
          <ul className="grid grid-cols-2 gap-x-4 text-paper/90">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={go(id)} className="roll-host inline-block">
                  <RollText>{label}</RollText>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-1 font-medium text-sage">Follow</p>
          <ul className="text-paper/90">
            <li><a className="roll-host flex w-fit gap-2.5" href={contact.instagram} target="_blank" rel="noopener"><Icon name="instagram" /><RollText>Instagram</RollText></a></li>
            <li><a className="roll-host flex w-fit gap-2.5" href={contact.facebook} target="_blank" rel="noopener"><Icon name="facebook" /><RollText>Facebook</RollText></a></li>
            <li><a className="roll-host flex w-fit gap-2.5" href={contact.whatsapp} target="_blank" rel="noopener"><Icon name="whatsapp" /><RollText>WhatsApp</RollText></a></li>
          </ul>
        </div>
      </div>
      </div>

      {/* The name, centred; each letter lifts under the pointer */}
      <div className="shell">
        <p aria-hidden className="ft-name mx-auto overflow-hidden text-sage md:w-[min(100%,150svh)]">
          <FitText className="wordmark">
            {"Tulus Hati".split("").map((ch, i) => (
              <span key={i} className="ft-letter inline-block">
                <span className="inline-block transition-[transform,color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-[0.14em] hover:text-paper">
                  {ch === " " ? " " : ch}
                </span>
              </span>
            ))}
          </FitText>
        </p>
        <p className="t-small mt-2 flex flex-wrap justify-between gap-x-6 gap-y-1 text-paper/70">
          <span>© {new Date().getFullYear()} Tulus Hati Ubud Retreat. All rights reserved.</span>
          <a href="#top" onClick={go("top")} className="roll-host inline-block">
            <RollText>Back to top ↑</RollText>
          </a>
        </p>
      </div>
    </footer>
  );
}
