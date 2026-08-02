import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { SelectedProjects } from "../components/site/SelectedProjects";
import { Testimonials } from "../components/site/Testimonials";
import { BeforeAfter } from "../components/site/BeforeAfter";
import { CTABand } from "../components/site/CTABand";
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

      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1180px] px-6 py-20 md:py-24">
          <Reveal className="mx-auto flex max-w-[62ch] flex-col items-center text-center">
            <p className="label-mono text-brass-deep">About Us</p>
            <h2 className="display-xl mt-5 max-w-[24ch] text-[26px] text-ink sm:text-[34px]">
              Studio Loam began with a simple belief — that a home should be
              built from the <em className="italic">material outward</em>.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.8] text-ink-soft">
              We design residential interiors around the texture and weight of
              real materials rather than passing trends. Plaster, walnut, brass
              and wool set the tone before a single layout is drawn. The result is
              a space that feels considered, quiet and enduring — one that seems to
              have always belonged.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="w-full py-24">
        <SelectedProjects />
      </section>

      <Testimonials />

      <BeforeAfter />

      <CTABand
        heading="Have a space worth getting right?"
        body="Tell us about the rooms, the constraints and the timeline. We'll tell you honestly whether we're the right studio for it."
      />
    </>
  );
}
