import { Link } from "@tanstack/react-router";

export function CTABand({
  heading,
  body,
  cta = "Start a Project",
}: {
  heading: string;
  body?: string;
  cta?: string;
}) {
  return (
    <section className="mt-28 bg-ink">
      <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-8 px-6 py-20 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="display-xl text-[32px] text-paper sm:text-[44px]">{heading}</h2>
          {body && (
            <p className="mt-4 max-w-md text-[15px] leading-[1.75] text-paper/70">{body}</p>
          )}
        </div>
        <Link to="/contact" className="btn-base border border-paper/40 text-paper hover:bg-paper hover:text-ink">
          {cta}
        </Link>
      </div>
    </section>
  );
}