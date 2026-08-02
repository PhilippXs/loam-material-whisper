import { Reveal } from "./Reveal";

const selectedProjects = [
  {
    num: "01",
    title: "The Kapani Apartment",
    desc: "Ano Poli, Thessaloniki — Full renovation, completed 2025.",
  },
  {
    num: "02",
    title: "Villa Ambelokipi",
    desc: "Panorama, Thessaloniki — New build interiors, completed 2024.",
  },
  {
    num: "03",
    title: "The Merchant's House",
    desc: "Ladadika, Thessaloniki — Styling & install, completed 2024.",
  },
  {
    num: "04",
    title: "The Olive Press House",
    desc: "Kalamaria, Thessaloniki — Renovation direction, completed 2023.",
  },
];

const gridImages = [
  // Project 01 (The Kapani Apartment)
  {
    url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    alt: "The Kapani Apartment - Living Room",
    span: "col-span-2 row-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=500&q=80",
    alt: "The Kapani Apartment - Dining Table Detail",
    span: "col-span-1 row-span-1",
  },
  {
    url: "/projects/kapani-portrait.png",
    alt: "The Kapani Apartment - Plaster Wall & Floor Lamp",
    span: "col-span-1 row-span-2",
  },

  // Project 02 (Villa Ambelokipi)
  {
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    alt: "Villa Ambelokipi - Kitchen",
    span: "col-span-2 row-span-2",
  },
  {
    url: "/projects/ambelokipi-portrait.png",
    alt: "Villa Ambelokipi - Entryway Detail",
    span: "col-span-1 row-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=500&q=80",
    alt: "Villa Ambelokipi - Chair Detail",
    span: "col-span-1 row-span-1",
  },

  // Project 03 (The Merchant's House)
  {
    url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    alt: "The Merchant's House - Main Living Space",
    span: "col-span-2 row-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=500&q=80",
    alt: "The Merchant's House - Bedroom Detail",
    span: "col-span-1 row-span-1",
  },
  {
    url: "/projects/merchant-portrait.png",
    alt: "The Merchant's House - Linen Bedding Detail",
    span: "col-span-1 row-span-2",
  },

  // Project 04 (The Olive Press House)
  {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80",
    alt: "The Olive Press House - Timber Detail",
    span: "col-span-2 row-span-2",
  },
  {
    url: "/projects/olive-press-portrait.png",
    alt: "The Olive Press House - Stone Wall & Shelf",
    span: "col-span-1 row-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
    alt: "The Olive Press House - Stone Plaster Detail",
    span: "col-span-1 row-span-1",
  },
];

export function SelectedProjects() {
  return (
    <div className="w-full">
      {/* Section Header — aligned to the narrower content container */}
      <div className="mx-auto w-full max-w-[1180px] px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-5">
          <h2 className="display-xl text-[30px] text-ink sm:text-[38px]">
            Selected projects
          </h2>
          <p className="label-mono text-ink-soft">PORTFOLIO — REV. 04/2026</p>
        </div>
      </div>

      {/*
        Near-full-bleed mosaic grid.
        Uses w-full (100% of the section) instead of 100vw so it can never
        exceed the visible viewport — 100vw would include the scrollbar width
        and force a horizontal scrollbar. Small side gutters (px-6 -> px-12)
        keep it off the true page edges while staying wider than the header.
      */}
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-10 lg:px-12">
        <div className="grid w-full grid-cols-2 md:grid-cols-4 gap-3 grid-flow-row-dense auto-rows-[150px] md:auto-rows-[200px]">
          {gridImages.map((img, idx) => (
            <Reveal key={idx} delay={idx * 60} className={img.span}>
              <div className="w-full h-full overflow-hidden">
                <img
                  src={img.url}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03] hover:opacity-90"
                  loading="lazy"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Projects details listed below — aligned to the narrower content container */}
      <div className="mx-auto w-full max-w-[1180px] px-6">
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 pt-12 border-t border-hairline">
          {selectedProjects.map((p, i) => (
            <Reveal key={p.num} delay={i * 90}>
              <div>
                <p className="label-mono text-brass-deep">{p.num}</p>
                <h3 className="display-xl mt-2 text-[24px] md:text-[28px] text-ink leading-tight">
                  {p.title}
                </h3>
                <p className="mt-3 font-mono text-[11.5px] leading-[1.7] text-ink-soft">
                  {p.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
