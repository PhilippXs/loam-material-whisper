import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/site/PageHero";
import { Reveal } from "../components/site/Reveal";
import { CTABand } from "../components/site/CTABand";

const title = "Services — Studio Loam Interior Design, Thessaloniki";
const description =
  "Four ways to work with Studio Loam: full-service interior design, renovation direction, furniture and sourcing, styling and install.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Services,
});

const services = [
  {
    n: "01",
    name: "Full-Service Interior Design",
    text: "End-to-end design for a whole home, from first site visit to the day the last shade is hung. Typically six to twelve months, depending on joinery and lead times.",
    items: [
      "Site survey, measured drawings and light study",
      "Space planning and joinery design",
      "Physical materials board — plaster, timber, stone, metal, cloth",
      "Lighting layout and circuit schedule",
      "Full furniture, fabric and fixture specification",
      "Contractor coordination and site visits through build",
      "Install, styling and written finish care sheet",
    ],
  },
  {
    n: "02",
    name: "Renovation Direction",
    text: "Design leadership alongside your architect and contractor. We hold the interior decisions — surfaces, joinery, lighting, sanitaryware — while they hold the structure.",
    items: [
      "Interior finishes and material schedule",
      "Joinery and millwork drawings for the fabricator",
      "Kitchen and bathroom design",
      "Fortnightly site presence during first fix and second fix",
      "Sample approvals and substitution review",
    ],
  },
  {
    n: "03",
    name: "Furniture & Sourcing",
    text: "For rooms whose bones are already right. A complete furniture and lighting plan with procurement handled by the studio — no walls move, no trades required.",
    items: [
      "Furniture layout to scale",
      "Furniture, rug and lighting specification",
      "Vintage and antique sourcing across Greece and Italy",
      "Upholstery and curtain-making with our workrooms",
      "Purchasing, tracking and delivery coordination",
    ],
  },
  {
    n: "04",
    name: "Styling & Install",
    text: "A shorter engagement for a finished or nearly finished house. We edit what you own, fill the gaps, and set the whole thing in a single day on site.",
    items: [
      "Half-day walkthrough and inventory",
      "Edit of existing pieces, room by room",
      "Sourcing of art, textiles, ceramics and objects",
      "One-day on-site install by the studio team",
      "Photography-ready final pass",
    ],
  },
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Four ways to work"
        italic="with us."
        lede="Every engagement below is scoped around the same method — material decisions first, everything else after. Pick the one that matches where your project actually is."
      />

      <section className="mx-auto max-w-[1180px] px-6 py-8">
        {services.map((s, i) => (
          <Reveal key={s.n} delay={i * 60}>
            <div className="grid gap-8 border-b border-hairline py-16 md:grid-cols-[auto_1fr_1fr] md:gap-14">
              <p className="label-mono text-brass-deep md:pt-2">{s.n}</p>
              <div>
                <h2 className="display-xl text-[28px] text-ink sm:text-[34px]">{s.name}</h2>
                <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.8] text-ink-soft">
                  {s.text}
                </p>
              </div>
              <ul className="space-y-3 md:pt-3">
                {s.items.map((it) => (
                  <li
                    key={it}
                    className="border-t border-hairline pt-3 text-[14.5px] leading-[1.6] text-ink-soft"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-[1180px] px-6 py-20">
        <div className="grid gap-10 bg-panel p-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="label-mono text-brass-deep">Investment</p>
            <h2 className="display-xl mt-4 text-[28px] text-ink sm:text-[34px]">
              We don't publish <em className="italic">a flat rate.</em>
            </h2>
          </div>
          <div className="space-y-5 text-[16px] leading-[1.8] text-ink-soft">
            <p>
              A four-room apartment in Ano Poli with sound floors and a new bathroom is not the
              same job as a coastal new build with bespoke joinery in every room. Quoting either
              from a price list would be a guess dressed up as a number.
            </p>
            <p>
              Instead we walk the space with you, scope the work honestly, and send a fixed
              design fee with a phased payment schedule. Furniture, fabrication and trades are
              budgeted separately and openly — you see supplier pricing, and our fee doesn't move
              when you spend more.
            </p>
            <p className="label-mono text-ink">
              Walkthroughs in Thessaloniki are free. Elsewhere in Greece, travel at cost.
            </p>
          </div>
        </div>
      </section>

      <CTABand
        heading="Not sure which one you need?"
        body="Describe the space in a paragraph. We'll tell you which engagement fits and what it would realistically take."
      />
    </>
  );
}