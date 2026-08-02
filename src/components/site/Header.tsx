import { Link } from "@tanstack/react-router";
import { useState } from "react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-plaster/95 backdrop-blur">
      <div className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4 md:flex md:justify-between">
        <Link to="/" className="min-w-0 truncate font-mono text-[13px] uppercase tracking-[0.22em] text-ink">
          Studio <span className="font-display italic tracking-normal text-[17px]">Loam</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="label-mono text-ink-soft transition-colors hover:text-brass-deep"
              activeProps={{ className: "label-mono text-ink" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-base btn-solid">
            Start a Project
          </Link>
        </nav>

        <button
          onClick={() => setOpen(true)}
          className="label-mono shrink-0 border border-hairline px-3 py-2 text-ink md:hidden"
          aria-label="Open menu"
        >
          Menu
        </button>
      </div>

      <div
        className="fixed inset-0 z-50 md:hidden"
        style={{ pointerEvents: open ? "auto" : "none" }}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-ink/40 transition-opacity duration-500"
          style={{ opacity: open ? 1 : 0 }}
        />
        <div
          className="absolute inset-y-0 right-0 w-[78%] max-w-xs border-l border-hairline bg-panel p-6 transition-transform duration-500"
          style={{ transform: open ? "translateX(0)" : "translateX(100%)" }}
        >
          <div className="flex justify-end">
            <button
              onClick={() => setOpen(false)}
              className="label-mono border border-hairline px-3 py-2 text-ink"
              aria-label="Close menu"
            >
              Close
            </button>
          </div>
          <nav className="mt-10 flex flex-col">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="display-xl border-b border-hairline py-4 text-[26px] text-ink"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="btn-base btn-solid mt-8"
            >
              Start a Project
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}