import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/site/PageHero";
import { Reveal } from "../components/site/Reveal";
import { ProjectCard } from "../components/site/ProjectCard";
import { CTABand } from "../components/site/CTABand";
import { projects } from "../components/site/projects";

const title = "Portfolio — Nine Residential Projects | Studio Loam";
const description =
  "Nine rooms across four cities: Thessaloniki, Athens, Nafplio and the Chalkidiki coast. Renovations, new build interiors, sourcing and installs by Studio Loam.";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio — 2021 to 2025"
        title="Nine rooms,"
        italic="four cities."
        lede="Draw each panel back to see the material study beneath it — hover on desktop, tap on mobile. Photography from the completed houses follows this spring."
      />

      <section className="mx-auto max-w-[1180px] px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 90}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand
        heading="Your house could be the tenth."
        body="We're scheduling projects starting in the next quarter."
      />
    </>
  );
}