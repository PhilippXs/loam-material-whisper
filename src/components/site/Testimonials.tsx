import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

type Testimonial = {
  project: string;
  quote: string;
  client: string;
  context: string;
  image: string;
  alt: string;
};

const testimonials: Testimonial[] = [
  {
    project: "The Kapani Apartment",
    quote:
      "They started with the actual plaster on the wall, not a picture of it. A year in, the apartment still feels warmer every time the light changes.",
    client: "Maria K.",
    context: "Ano Poli, Thessaloniki",
    image: "/testimonials/kapani.png",
    alt: "The Kapani Apartment living room with lime plaster walls and walnut joinery",
  },
  {
    project: "Villa Ambelokipi",
    quote:
      "We came in with a mood board and left with a materials board. The kitchen is the room the whole family drifts toward now — it simply feels right.",
    client: "Nikos & Elena P.",
    context: "Ambelokipi",
    image: "/testimonials/ambelokipi.png",
    alt: "Villa Ambelokipi kitchen with oak cabinetry and aged brass hardware",
  },
  {
    project: "The Merchant's House",
    quote:
      "Every decision traced back to something we could hold in our hands. The bedroom is the most restful room we have ever lived in.",
    client: "Sofia D.",
    context: "Ladadika",
    image: "/testimonials/merchant.png",
    alt: "The Merchant's House bedroom with natural linen bedding and aged plaster",
  },
  {
    project: "The Olive Press House",
    quote:
      "They respected the bones of the old building instead of covering them up. Stone, timber and wool — nothing shouts, and that is exactly what we wanted.",
    client: "Yannis M.",
    context: "Halkidiki",
    image: "/testimonials/olive-press.png",
    alt: "The Olive Press House interior with stone walls and timber beams",
  },
  {
    project: "The Seaside Residence",
    quote:
      "The studio understood restraint. Light, plaster and a few honest materials — the house feels calm the moment you walk in from the coast.",
    client: "Christina V.",
    context: "Peraia",
    image: "/testimonials/seaside.png",
    alt: "The Seaside Residence living space with lime-washed walls and oak shelving",
  },
];

const AUTOPLAY_MS = 7000;

export function Testimonials() {
  const [active, setActive] = useState(0);
  const count = testimonials.length;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => {
    setActive((index + count) % count);
  }, [count]);

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Autoplay, paused while the user hovers the section.
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setActive((a) => (a + 1) % count);
    }, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, count]);

  const current = testimonials[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="border-y border-hairline bg-plaster-deep"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto grid max-w-[1180px] items-stretch gap-14 px-6 py-24 md:grid-cols-2">
        {/* Left column — project photo, flat / no radius */}
        <Reveal>
          <div className="relative aspect-[3/4] w-full overflow-hidden md:aspect-auto md:h-full md:min-h-[520px]">
            {testimonials.map((t, i) => (
              <img
                key={t.image}
                src={t.image}
                alt={t.alt}
                loading={i === 0 ? "eager" : "lazy"}
                aria-hidden={i !== active}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </Reveal>

        {/* Right column — review content */}
        <Reveal delay={120}>
          <div className="flex h-full flex-col justify-center">
            <p className="label-mono text-brass-deep">{current.project}</p>

            <blockquote
              aria-live="polite"
              className="display-xl mt-6 text-[24px] italic text-ink sm:text-[32px]"
            >
              {current.quote}
            </blockquote>

            <footer className="mt-7 font-mono text-[11.5px] leading-[1.7] text-ink-soft">
              — {current.client}, {current.context}
            </footer>

            {/* Controls */}
            <div className="mt-10 flex items-center gap-6">
              <div className="flex gap-2" role="tablist" aria-label="Select testimonial">
                {testimonials.map((t, i) => (
                  <button
                    key={t.project}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Show testimonial ${i + 1}: ${t.project}`}
                    onClick={() => goTo(i)}
                    className="group flex flex-col items-center gap-2 py-1"
                  >
                    <span
                      className={`label-mono transition-colors ${
                        i === active ? "text-ink" : "text-ink-soft/50 group-hover:text-ink-soft"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`h-px transition-all duration-300 ${
                        i === active
                          ? "w-6 bg-brass-deep"
                          : "w-3 bg-hairline group-hover:bg-ink-soft"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center border border-hairline text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <span aria-hidden="true" className="text-[15px] leading-none">
                    ←
                  </span>
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center border border-hairline text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <span aria-hidden="true" className="text-[15px] leading-none">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
