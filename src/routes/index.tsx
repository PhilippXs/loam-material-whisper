import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { MaterialIndex } from "../components/site/MaterialIndex";
import { TextureBlock } from "../components/site/TextureBlock";
import { ProjectCard } from "../components/site/ProjectCard";
import { CTABand } from "../components/site/CTABand";
import { projects } from "../components/site/projects";
import heroImage from "../assets/hero-living-room.jpg";

const title = "Studio Loam — Residential Interior Design in Thessaloniki";
const description =
  "Homes designed from the material outward — plaster, walnut, brass and wool. Studio Loam is a residential interior design studio in Thessaloniki, Greece.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden border-b border-hairline">
        <img
          src={heroImage}
          alt="Warm luxury living room with lime plaster walls, walnut joinery, brass lighting and bouclé upholstery"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0.3) 45%, rgba(0,0,0,0.15))",
          }}
        />
        <div className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-col items-center px-6 pb-20 pt-32 text-center md:pt-40">
          <Reveal className="flex flex-col items-center">
            <p className="label-mono text-paper/80">
              Residential Interior Design — Est. Thessaloniki
            </p>
            <h1 className="display-xl mt-7 text-[34px] text-paper sm:text-[54px] lg:text-[68px]">
              Homes that feel like they were
              <br />
              <em className="italic">always there</em>
            </h1>
            <p className="mt-7 max-w-[560px] text-[16px] leading-[1.8] text-paper/85">
              We design from the material outward — plaster, walnut, brass, wool — so every
              room carries weight, warmth, and a sense of having been lived in before you
              arrived.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link
                to="/portfolio"
                className="btn-base border border-paper bg-paper text-ink transition-colors hover:border-brass hover:bg-brass hover:text-paper"
              >
                View the Portfolio
              </Link>
              <Link
                to="/services"
                className="btn-base border border-paper/70 text-paper transition-colors hover:bg-paper/15"
              >
                Our Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 py-24">
        <MaterialIndex />
      </section>

      <section className="border-y border-hairline bg-plaster-deep">
        <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-6 py-24 md:grid-cols-2">
          <Reveal>
            <TextureBlock texture="moss" ratio="1 / 1" label="Moss-toned material study" />
          </Reveal>
          <Reveal delay={120}>
            <p className="label-mono text-brass-deep">Philosophy</p>
            <h2 className="display-xl mt-5 text-[30px] text-ink sm:text-[40px]">
              We design rooms around what they're made of, not what they look like{" "}
              <em className="italic">in a photograph</em>
            </h2>
            <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.8] text-ink-soft">
              Most projects start with a mood board. Ours start with a materials board — the
              actual plaster sample, the actual brass pull, the actual weight of the fabric in
              your hand. Everything downstream follows from those decisions rather than a trend.
            </p>
            <Link
              to="/about"
              className="label-mono mt-8 inline-block border-b border-brass pb-1 text-brass-deep"
            >
              More about the studio
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-5">
          <h2 className="display-xl text-[30px] text-ink sm:text-[38px]">Selected work</h2>
          <Link to="/portfolio" className="label-mono text-brass-deep">
            All nine projects →
          </Link>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand
        heading="Have a space worth getting right?"
        body="Tell us about the rooms, the constraints and the timeline. We'll tell you honestly whether we're the right studio for it."
      />
    </>
  );
}
