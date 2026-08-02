import { Link } from "@tanstack/react-router";

const swatches = [
  { n: "01", c: "radial-gradient(120% 90% at 25% 15%, #f7f4ec, #ddd2b8)" },
  { n: "02", c: "linear-gradient(150deg, #6b4a2c, #43290f)" },
  { n: "03", c: "linear-gradient(140deg, #d9b475, #7c5b2e)" },
  { n: "04", c: "radial-gradient(70% 70% at 35% 30%, #f7f4ec, #c6b899)" },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-plaster-deep">
      <div className="mx-auto max-w-[1180px] px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-mono text-[13px] uppercase tracking-[0.22em] text-ink">
              Studio <span className="font-display italic tracking-normal text-[17px]">Loam</span>
            </p>
            <p className="mt-4 max-w-[26ch] text-[14px] leading-[1.7] text-ink-soft">
              Residential interiors designed from the material outward. Thessaloniki, Greece.
            </p>
            <div className="mt-6 flex gap-2">
              {swatches.map((s) => (
                <div key={s.n} className="text-center">
                  <div
                    className="h-8 w-8"
                    style={{ background: s.c, border: "1px solid rgba(42,32,24,0.16)" }}
                  />
                  <span className="label-mono mt-1 block text-[10px] text-ink-soft">{s.n}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="label-mono text-brass-deep">Studio</p>
            <ul className="mt-4 space-y-2 text-[14px] text-ink-soft">
              <li><Link to="/about" className="hover:text-brass-deep">About</Link></li>
              <li><Link to="/services" className="hover:text-brass-deep">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-brass-deep">Portfolio</Link></li>
            </ul>
          </div>

          <div>
            <p className="label-mono text-brass-deep">Contact</p>
            <ul className="mt-4 space-y-2 text-[14px] text-ink-soft">
              <li><a href="mailto:hello@studioloam.gr" className="hover:text-brass-deep">hello@studioloam.gr</a></li>
              <li><a href="tel:+302310000000" className="hover:text-brass-deep">+30 231 000 0000</a></li>
            </ul>
          </div>

          <div>
            <p className="label-mono text-brass-deep">Studio hours</p>
            <ul className="mt-4 space-y-2 text-[14px] text-ink-soft">
              <li>Mon–Fri, 9:00–18:00</li>
              <li>Site visits by appointment</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-hairline pt-6 sm:flex-row sm:justify-between">
          <p className="label-mono text-ink-soft">© {new Date().getFullYear()} Studio Loam</p>
          <p className="label-mono text-ink-soft">Ermou 21, Thessaloniki, 546 24, Greece</p>
        </div>
      </div>
    </footer>
  );
}