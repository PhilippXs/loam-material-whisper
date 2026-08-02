import { Reveal } from "./Reveal";

const materials = [
  {
    n: "01",
    name: "Lime Plaster",
    spec: "Hand-troweled, three coats. Breathes, ages, holds light differently at 9am and 6pm.",
    swatch: "radial-gradient(120% 90% at 25% 15%, #f7f4ec, #e2d8c2 60%, #cdc0a4)",
  },
  {
    n: "02",
    name: "European Walnut",
    spec: "Solid, oiled — never veneer-only. Cut from one log per room where the budget allows.",
    swatch: "linear-gradient(150deg, #6b4a2c, #43290f)",
  },
  {
    n: "03",
    name: "Unlacquered Brass",
    spec: "Left to patina. Pulls, valves and rails darken with the hands that use them.",
    swatch: "linear-gradient(140deg, #d9b475, #a2793f 55%, #7c5b2e)",
  },
  {
    n: "04",
    name: "Wool Bouclé",
    spec: "620 g/m², undyed fleece. Chosen by weight in the hand before colour is discussed.",
    swatch: "radial-gradient(70% 70% at 35% 30%, #f7f4ec, #ddd2b8 70%, #c6b899)",
  },
];

export function MaterialIndex({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      {!compact && (
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-5">
          <h2 className="display-xl text-[30px] text-ink sm:text-[38px]">
            Material index
          </h2>
          <p className="label-mono text-ink-soft">Specimen sheet — Rev. 04 / 2026</p>
        </div>
      )}
      <div className="grid grid-cols-1 gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-4">
        {materials.map((m, i) => (
          <Reveal key={m.n} delay={i * 90}>
            <div className="h-full bg-plaster p-6">
              <div
                className="h-24 w-24"
                style={{ background: m.swatch, border: "1px solid rgba(42,32,24,0.16)" }}
              />
              <p className="label-mono mt-5 text-brass-deep">{m.n}</p>
              <h3 className="display-xl mt-1 text-[21px] text-ink">{m.name}</h3>
              {!compact && (
                <p className="mt-3 font-mono text-[11.5px] leading-[1.7] text-ink-soft">
                  {m.spec}
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}