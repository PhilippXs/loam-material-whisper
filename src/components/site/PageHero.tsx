import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  italic,
  lede,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  lede: string;
}) {
  return (
    <section className="border-b border-hairline">
      <div className="mx-auto max-w-[1180px] px-6 pb-16 pt-20 md:pt-28">
        <Reveal>
          <p className="label-mono text-brass-deep">{eyebrow}</p>
          <h1 className="display-xl mt-6 max-w-[16ch] text-[40px] text-ink sm:text-[56px]">
            {title}
            {italic && <em className="italic"> {italic}</em>}
          </h1>
          <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.8] text-ink-soft">{lede}</p>
        </Reveal>
      </div>
    </section>
  );
}