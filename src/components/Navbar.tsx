import { useEffect, useState } from "react";
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/data";
import { cn } from "@/utils/cn";
import { Logo } from "./ui";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top info bar */}
      <div
        className={cn(
          "hidden overflow-hidden bg-navy-950 text-[11px] text-slate-300 transition-all duration-300 md:block",
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-1.5 lg:flex">
              <MapPin className="h-3.5 w-3.5 text-brand-400"  aria-hidden="true" />
              {COMPANY.address}
            </span>
            <a
              href={`tel:${COMPANY.phones[0]}`}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
              aria-label={`Call ${COMPANY.phones[0]}`}
            >
              <Phone className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
              {COMPANY.phones[0]}
            </a>
            <a
              href={`mailto:${COMPANY.emails[0]}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-white xl:flex"
              aria-label={`Email ${COMPANY.emails[0]}`}
            >
              <Mail className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
              {COMPANY.emails[0]}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="rounded-sm border border-brand-500/50 px-2 py-0.5 font-bold tracking-widest text-brand-300">
              {COMPANY.rc}
            </span>
            <span className="font-motto italic text-brand-200">{COMPANY.motto}</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
       aria-label="Main navigation"
        className={cn(
          "transition-all duration-300",
          solid ? "bg-white/95 shadow-lg shadow-navy-900/10" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Logo light={!solid} />
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={cn(
                    "text-[13px] font-bold uppercase tracking-wider transition-colors hover:text-brand-500  focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500",
                    solid ? "text-navy-900" : "text-white/90",
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-[13px] font-bold uppercase tracking-wider text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 sm:flex"
            >
              Get a Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
            type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={cn(
                "grid h-10 w-10 place-items-center rounded-lg border lg:hidden",
                "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500",
                solid ? "border-slate-200 text-navy-900" : "border-white/30 text-white",
              )}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        <div
           id="mobile-menu"
            className={cn(
              "bg-white shadow-xl lg:hidden",
             !open && "hidden",
            )}
        >
          <ul className="space-y-1 px-4 py-4">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-2.5 text-sm font-bold uppercase tracking-wider text-navy-900 transition-colors hover:bg-brand-50 hover:text-brand-600"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-sm font-bold uppercase tracking-wider text-white"
              >
                Get a Quote <ArrowRight className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
