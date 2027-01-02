import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { IMG, STATS, type Stat } from "@/data";
import { MottoStrip, Reveal, useInView } from "./ui";

function useCountUp(target: number, start: boolean, duration = 1800) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return val;
}

function StatCard({
  icon: Icon,
  value,
  suffix,
  label,
  start,
  delay,
}: Stat & { start: boolean; delay: number }) {
  const val = useCountUp(value, start);
  return (
    <Reveal delay={delay}>
      <div className="flex flex-col items-center text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
          <Icon className="h-7 w-7" />
        </span>
        <p className="mt-4 font-display text-4xl font-black text-navy-900">
          {val}
          {suffix}
        </p>
        <p className="mt-1 text-[11px] font-bold uppercase tracking-widest text-slate-500">
          {label}
        </p>
      </div>
    </Reveal>
  );
}

export default function Hero() {
  const [statsRef, statsInView] = useInView<HTMLDivElement>(0.3);

  return (
    <>
      <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-navy-950">
        <img
          src={IMG.hero}
          alt="FAKAD Engineering project"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-800/50" />
        <div className="bg-blueprint absolute inset-0 opacity-60" />
        <div className="absolute -right-24 top-1/4 hidden h-96 w-96 rotate-45 rounded-[3rem] border-[30px] border-brand-500/10 lg:block" />
         {/* New Year Celebration Card */}
<div className="absolute right-8 top-1/2 z-20 hidden -translate-y-1/2 lg:block xl:right-16">
  <div className="relative w-[320px] overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">

    {/* Decorative glow */}
    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-400/20 blur-3xl" />

    <div className="relative">
      <span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/20 text-brand-300">
        <Sparkles className="h-8 w-8" />
      </span>

      <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-300">
        A New Beginning
      </p>

      <h2 className="mt-3 font-display text-4xl font-black leading-tight text-white">
        HAPPY
        <br />
        NEW YEAR
        <span className="mt-1 block text-5xl text-brand-400">
          2027
        </span>
      </h2>

      <div className="my-5 h-1 w-16 rounded-full bg-brand-500" />

      <p className="text-sm leading-relaxed text-slate-200">
        A new year brings new opportunities, greater possibilities,
        and fresh beginnings.
      </p>

      <p className="mt-4 text-sm font-semibold leading-relaxed text-white">
        May we continue building excellence, engineering possibilities,
        and creating a lasting impact.
      </p>

      <div className="mt-6 border-t border-white/20 pt-5">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-300">
          FAKAD Engineering Company Ltd
        </p>
        <p className="mt-1 text-xs text-slate-300">
          Quality · Integrity · Professionalism
        </p>
      </div>
      </div>
      </div>
    </div> 
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-44 pt-36 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/40 bg-brand-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400 motion-reduce:animate-none" />
              RC-8903054 · Registered Engineering Company
            </span>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-6">
              <span className="block text-lg font-semibold uppercase tracking-[0.55em] text-brand-300 sm:text-2xl">
                Welcome to
              </span>
              <span className="mt-1 block font-display text-[4.2rem] font-black leading-none text-white sm:text-8xl lg:text-[7.5rem]">
                FAKAD
              </span>
              <span className="mt-3 flex items-center gap-4">
                <span className="h-1.5 w-16 bg-brand-500" />
                <span className="text-sm font-bold uppercase tracking-[0.45em] text-white/85 sm:text-lg">
                  Engineering Company Ltd
                </span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              A dynamic, progressive engineering company delivering civil construction, building and
              consultancy works across Nigeria — built on{" "}
              <span className="font-semibold text-white">Quality, Integrity &amp; Professionalism</span>.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-brand-600/40 transition hover:bg-brand-500"
              >
                Explore Our Services
                <ArrowRight aria-hidden="true"  className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white/10"
              >
                Contact Us
              </a>
            </div>
          </Reveal>
        </div>

        <a
          href="#about"
          aria-label="Scroll down"
          className="absolute bottom-24 left-1/2 z-10 -translate-x-1/2 text-white/70 transition-colors hover:text-white  focus-visible:outline-2 focus-visible:outline-white md:block"
        >
          <ChevronDown  aria-hidden="true" className="animate-bounce-soft h-8 w-8 motion-reduce:animate-none" />
        </a>

        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 shadow-lg">
          <MottoStrip className="py-3" />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            ref={statsRef}
            className="grid grid-cols-2 gap-x-4 gap-y-10 rounded-2xl border border-slate-100 bg-white px-6 py-10 shadow-2xl shadow-navy-900/10 lg:grid-cols-4"
          >
            {STATS.map((s, i) => (
              <StatCard key={s.label} {...s} start={statsInView} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
