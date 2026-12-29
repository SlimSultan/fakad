import { HeartPulse, Leaf, ShieldCheck, type LucideIcon } from "lucide-react";
import { IMG } from "@/data";
import { Reveal, SectionHeading } from "./ui";

const PILLARS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    text: "PPE on every site, daily toolbox talks and a zero-accident culture — every worker goes home safe.",
  },
  {
    icon: Leaf,
    title: "Environmental Care",
    text: "Erosion control, responsible waste management and sustainable construction methods on all our projects.",
  },
  {
    icon: HeartPulse,
    title: "Our People",
    text: "Continuous training, fair welfare and a respectful working environment for every member of the team.",
  },
];

export default function HSE() {
  return (
    <section id="hse" className="relative overflow-hidden bg-navy-950 py-20 sm:py-28">
      <div className="bg-blueprint absolute inset-0" />
      <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-brand-600/15 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <Reveal>
            <SectionHeading
              dark
              align="left"
              eyebrow="Our Commitment"
              title={
                <>
                  Health, Safety &amp; Environment <span className="text-brand-400">(HSE)</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 text-base leading-relaxed text-slate-300">
              FAKAD Engineering Company Ltd is committed to upholding the highest standards of
              health, safety and environmental protection across all its construction activities. Our
              systems combine fresh company energy with proven technical expertise — ensuring every
              project is executed efficiently, safely and to the highest standards of quality.
            </p>
          </Reveal>
          <div className="mt-8 space-y-4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 110}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-brand-400/40">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                    <p.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-white">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="relative mb-12 lg:mb-0">
          <img
            src={IMG.ppa}
            alt="Construction workers wearing safety gear on site"
             loading="lazy"
             decoding="async"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
          />
          <img
            src={IMG.atmosphere}
            alt="Excavator working on a construction site"
            loading="lazy"
            decoding="async"
            className="absolute -bottom-10 -left-4 hidden aspect-[4/3] w-52 rounded-2xl border-4 border-navy-950 object-cover shadow-xl sm:block"
          />
          <div className="absolute -top-3 right-3 rounded-xl bg-brand-600 px-3 py-2 text-white shadow-lg sm:-top-5 sm:right-6 sm:px-5 sm:py-3">
            <p className="font-display text-lg font-black leading-none">100%</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-100">
              PPE compliance on site
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
