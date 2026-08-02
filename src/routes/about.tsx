import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/site/PageHero";
import { Reveal } from "../components/site/Reveal";
import { TextureBlock } from "../components/site/TextureBlock";
import { CTABand } from "../components/site/CTABand";

const title = "About Studio Loam — Elena Marchetti, Thessaloniki";
const description =
  "Founded in 2016 by Elena Marchetti after a decade of Mediterranean restoration work. Four stages, real materials, one project at a time per designer.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: About,
});

const stages = [
  {
    n: "01",
    name: "Discover",
    sub: "Site & Story",
    text: "A day in the space, measured and photographed. We record light hours, existing substrates, and how you actually move through the rooms.",
  },
  {
    n: "02",
    name: "Draft",
    sub: "Layout & Materials",
    text: "Plans and a physical materials board. Nothing is approved from a render — you hold the plaster, the timber and the cloth first.",
  },
  {
    n: "03",
    name: "Source",
    sub: "Fabrication & Furniture",
    text: "Joinery drawings to the workshop, lead times tracked, upholstery and lighting procured against a single itemised schedule.",
  },
  {
    n: "04",
    name: "Install",
    sub: "Styling & Handover",
    text: "Delivery choreographed into one or two days on site, styled, snagged, then a written care sheet for every finish in the house.",
  },
];

const commitments = [
  {
    title: "Materials",
    text: "No laminate, no veneer-only casework in anything we specify as solid. If a budget can't carry solid timber, we change the design rather than the description.",
  },
  {
    title: "Sourcing",
    text: "Local workshops first — the marble yard in Oraiokastro, the joiners outside Kilkis, the weavers in Trikala. Imports only when nothing here can do the work.",
  },
  {
    title: "Scope",
    text: "One project at a time per designer. It limits how much work we take, and it's the reason installs land on the date we gave you in month one.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About the studio"
        title="Grounded,"
        italic="deliberately."
        lede="Studio Loam was founded on a plain belief: a room is only as good as the substances it's built from. We work slowly, specify honestly, and finish what we start."
      />

      <section className="mx-auto grid max-w-[1180px] gap-14 px-6 py-24 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <TextureBlock texture="oxblood" ratio="4 / 5" label="Oxblood pigment study" />
          <p className="label-mono mt-3 text-ink-soft">Elena Marchetti — Founder, Studio Loam</p>
        </Reveal>
        <Reveal delay={120}>
          <p className="label-mono text-brass-deep">Founder's note</p>
          <blockquote className="display-xl mt-5 text-[28px] text-ink sm:text-[38px]">
            “I trained as an architect before I ever picked <em className="italic">a paint colour.</em>”
          </blockquote>
          <div className="mt-7 space-y-5 text-[16px] leading-[1.8] text-ink-soft">
            <p>
              Elena spent a decade on restoration work across the Mediterranean — stone houses
              in Nafplio, a shuttered olive press outside Kalamata, apartment blocks in Genoa
              where every wall had four centuries of lime on it.
            </p>
            <p>
              She started Studio Loam in Thessaloniki in 2016 to keep doing that work at the
              scale of a home: reading what a building already is, then adding only what it can
              carry. The studio is small on purpose and stays that way.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-hairline bg-plaster-deep">
        <div className="mx-auto max-w-[1180px] px-6 py-24">
          <h2 className="display-xl border-b border-hairline pb-5 text-[30px] text-ink sm:text-[38px]">
            Four stages, in order
          </h2>
          <div className="grid gap-px bg-hairline md:grid-cols-4">
            {stages.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="h-full bg-plaster-deep p-7">
                  <p className="label-mono text-brass-deep">{s.n}</p>
                  <h3 className="display-xl mt-3 text-[24px] text-ink">{s.name}</h3>
                  <p className="label-mono mt-1 text-ink-soft">{s.sub}</p>
                  <p className="mt-4 text-[15px] leading-[1.75] text-ink-soft">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 py-24">
        <h2 className="display-xl border-b border-hairline pb-5 text-[30px] text-ink sm:text-[38px]">
          Working commitments
        </h2>
        <div className="grid gap-px bg-hairline md:grid-cols-3">
          {commitments.map((c, i) => (
            <Reveal key={c.title} delay={i * 90}>
              <div className="h-full bg-plaster p-7">
                <h3 className="display-xl text-[24px] text-ink">{c.title}</h3>
                <p className="mt-4 text-[15px] leading-[1.75] text-ink-soft">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand
        heading="Want to work with the studio?"
        body="We take a small number of residential projects each year. Early conversations are free and unhurried."
      />
    </>
  );
}