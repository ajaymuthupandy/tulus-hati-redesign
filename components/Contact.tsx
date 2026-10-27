"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { contact, contactPhoto } from "@/lib/content";

const TYPES = ["Couple", "Family", "Group retreat", "Solo"] as const;

function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div>
      <span className="t-small text-ink-soft">{label}</span>
      <div className="mt-1 flex h-10 items-center justify-between bg-cream">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} className="grid h-full w-11 place-items-center text-[20px] transition-colors hover:bg-sage" aria-label={`Fewer ${label.toLowerCase()}`}>
          −
        </button>
        <output className="t-body font-medium tabular-nums" aria-live="polite">{value}</output>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} className="grid h-full w-11 place-items-center text-[20px] transition-colors hover:bg-sage" aria-label={`More ${label.toLowerCase()}`}>
          +
        </button>
      </div>
    </div>
  );
}

export default function Contact() {
  const [type, setType] = useState<(typeof TYPES)[number]>("Couple");
  const [date, setDate] = useState("");
  const [nights, setNights] = useState(5);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");

  const message = useMemo(() => {
    const when = date
      ? `from ${new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`
      : "on dates we’re still deciding";
    const who = type === "Group retreat" ? `a retreat for ${guests} guests` : `a ${type.toLowerCase()} stay for ${guests} ${guests === 1 ? "guest" : "guests"}`;
    return `Hi Tulus Hati${name ? `, this is ${name.trim()}` : ""}. We’d love ${who}, ${nights} ${nights === 1 ? "night" : "nights"} ${when}. Is that available?`;
  }, [type, date, nights, guests, name]);

  const wa = `https://wa.me/${contact.phoneRaw}?text=${encodeURIComponent(message)}`;
  const mail = `mailto:${contact.email}?subject=${encodeURIComponent(`Stay enquiry · ${type}`)}&body=${encodeURIComponent(message)}`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="frame relative justify-end overflow-hidden bg-forest-deep py-0">
      <div className="absolute inset-0">
        <Image src={contactPhoto.src} alt={contactPhoto.alt} fill placeholder="blur" sizes="100vw" className="contact-photo object-cover object-[30%_50%]" data-reveal="clip" />
        <div className="scrim-bottom absolute inset-0" aria-hidden />
      </div>

      {/* Phone: where we are, over the photograph */}
      <p className="shell t-small absolute inset-x-0 top-0 flex justify-between gap-3 pt-4 font-medium text-paper md:hidden [@media(max-height:720px)]:hidden">
        <span>Pejeng, Bali · {contact.phone}</span>
        <a href={contact.maps} target="_blank" rel="noopener">Directions →</a>
      </p>

      {/* Desktop: practical details, bottom-left on the photograph */}
      <div className="shell absolute bottom-0 left-0 hidden pb-[clamp(20px,4svh,40px)] text-paper md:block">
        <address data-reveal className="t-body grid max-w-[560px] grid-cols-2 gap-x-10 gap-y-2 not-italic">
          <p className="t-heading col-span-2 font-medium leading-tight">
            {contact.address[0]},
            <br />
            {contact.address[1]}
          </p>
          <a className="link-line justify-self-start" href={`tel:+${contact.phoneRaw}`}>{contact.phone}</a>
          <a className="link-line justify-self-start" href={contact.maps} target="_blank" rel="noopener">Get directions →</a>
          <a className="link-line col-span-2 justify-self-start" href={`mailto:${contact.email}`}>{contact.email}</a>
        </address>
      </div>

      {/* The visit card: build the enquiry, watch the message write itself */}
      <div className="relative z-10 mx-[var(--gutter)] mb-[var(--gutter)] md:absolute md:right-[var(--gutter)] md:top-1/2 md:m-0 md:w-[440px] md:-translate-y-1/2">
        <form
          data-reveal
          onSubmit={(e) => {
            e.preventDefault();
            window.open(wa, "_blank", "noopener");
          }}
          className="flex flex-col gap-[clamp(8px,1.5svh,16px)] bg-paper p-[clamp(16px,2.8svh,32px)] text-ink"
        >
          <h2 id="contact-title" className="display t-heading">
            Plan your stay
          </h2>

          <fieldset>
            <legend className="t-small text-ink-soft">Who’s coming</legend>
            <div className="mt-1 grid grid-cols-4 gap-1">
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  aria-pressed={type === t}
                  className={`t-small h-10 px-1 font-medium transition-colors ${type === t ? "bg-forest text-paper" : "bg-cream hover:bg-sage"}`}
                >
                  {t === "Group retreat" ? "Group" : t}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-[1.3fr_1fr_1fr]">
            <label className="col-span-2 block sm:col-span-1">
              <span className="t-small text-ink-soft">Arrival</span>
              <input
                type="date"
                value={date}
                min={new Date().toISOString().slice(0, 10)}
                suppressHydrationWarning
                onChange={(e) => setDate(e.target.value)}
                className="t-body mt-1 h-10 w-full bg-cream px-2 outline-none focus-visible:outline-2 focus-visible:outline-sage-deep"
              />
            </label>
            <Stepper label="Nights" value={nights} min={1} max={30} onChange={setNights} />
            <Stepper label="Guests" value={guests} min={1} max={24} onChange={setGuests} />
          </div>

          <label className="block">
            <span className="t-small text-ink-soft">Your name</span>
            <input
              type="text"
              value={name}
              autoComplete="name"
              onChange={(e) => setName(e.target.value)}
              placeholder="Optional"
              className="t-body mt-1 h-10 w-full bg-cream px-3 outline-none placeholder:text-ink-soft/70 focus-visible:outline-2 focus-visible:outline-sage-deep"
            />
          </label>

          <p className="t-small bg-cream/60 p-3 leading-[1.5]" aria-live="polite">
            {message}
          </p>

          <div className="flex flex-col gap-2">
            <a href={wa} target="_blank" rel="noopener" className="btn btn-forest w-full">
              Send on WhatsApp <span className="arrow" aria-hidden>→</span>
            </a>
            <a href={mail} className="link-line t-small self-center font-medium">
              Or send it by email
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
