import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageHero } from "../components/site/PageHero";
import { Reveal } from "../components/site/Reveal";
import { TextureBlock } from "../components/site/TextureBlock";

const title = "Contact Studio Loam — Ermou 21, Thessaloniki";
const description =
  "Start a residential interior project with Studio Loam. Ermou 21, Thessaloniki. hello@studioloam.gr, +30 231 000 0000.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Contact,
});

const fieldClass =
  "mt-2 w-full border border-hairline bg-paper px-4 py-3 text-[15px] text-ink outline-none transition-colors focus:border-brass";
const labelClass = "label-mono text-ink-soft";

function Contact() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setName(String(data.get("name") ?? "").split(" ")[0] ?? "");
    setSent(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about"
        italic="the space."
        lede="Tell us where the house is, what state it's in, and when you'd like to be living in it. We reply to every enquiry within two working days."
      />

      <section className="mx-auto grid max-w-[1180px] gap-16 px-6 py-20 md:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          {sent ? (
            <div className="border border-hairline bg-panel p-10">
              <p className="label-mono text-brass-deep">Enquiry received</p>
              <h2 className="display-xl mt-4 text-[28px] text-ink sm:text-[34px]">
                Thank you{name ? `, ${name}` : ""} — <em className="italic">we have it.</em>
              </h2>
              <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.8] text-ink-soft">
                Elena reads every enquiry herself. You'll hear back within two working days,
                usually with a few questions about the building before we suggest a walkthrough.
              </p>
              <button onClick={() => setSent(false)} className="btn-base btn-outline mt-8">
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="name">Name</label>
                  <input id="name" name="name" required className={fieldClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required className={fieldClass} />
                </div>
              </div>
              <div>
                <label className={labelClass} htmlFor="phone">Phone (optional)</label>
                <input id="phone" name="phone" className={fieldClass} />
              </div>
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="type">Project type</label>
                  <select id="type" name="type" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>Select</option>
                    <option>Full-Service Interior Design</option>
                    <option>Renovation Direction</option>
                    <option>Furniture &amp; Sourcing</option>
                    <option>Styling &amp; Install</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="budget">Budget</label>
                  <select id="budget" name="budget" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>Select</option>
                    <option>Under €20,000</option>
                    <option>€20,000–€60,000</option>
                    <option>€60,000–€150,000</option>
                    <option>€150,000+</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass} htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={6} required className={fieldClass} />
              </div>
              <button type="submit" className="btn-base btn-solid">Send</button>
            </form>
          )}
        </Reveal>

        <Reveal delay={120}>
          <div className="space-y-8 border-t border-hairline pt-8">
            <div>
              <p className={labelClass}>Studio</p>
              <p className="mt-2 text-[16px] leading-[1.8] text-ink">
                Ermou 21<br />Thessaloniki, 546 24<br />Greece
              </p>
            </div>
            <div>
              <p className={labelClass}>Email</p>
              <a href="mailto:hello@studioloam.gr" className="mt-2 block text-[16px] text-brass-deep">
                hello@studioloam.gr
              </a>
            </div>
            <div>
              <p className={labelClass}>Phone</p>
              <a href="tel:+302310000000" className="mt-2 block text-[16px] text-brass-deep">
                +30 231 000 0000
              </a>
            </div>
            <div>
              <p className={labelClass}>Hours</p>
              <p className="mt-2 text-[16px] leading-[1.8] text-ink-soft">
                Mon–Fri, 9:00–18:00<br />Site visits by appointment
              </p>
            </div>
          </div>
          <TextureBlock texture="brass" ratio="3 / 2" className="mt-10" label="Brass material study" />
          <p className="label-mono mt-3 text-ink-soft">Fig. 09 — Unlacquered brass, six months on</p>
        </Reveal>
      </section>
    </>
  );
}