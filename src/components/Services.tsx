import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CAPABILITIES, EQUIPMENT, IMG, SECTORS, SERVICES } from "@/data";
import { Reveal, SectionHeading } from "./ui";

export default function Services() {
  return (
    <>
      {/* Area of operation */}
      <section id="operation" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div className="order-2 lg:order-1">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Where We Work"
                title={
                  <>
                    Area of <span className="text-brand-600">Operation</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 text-base leading-relaxed text-slate-600">
                FAKAD Engineering Company Ltd operates across Nigeria, with its headquarters in Wuye,
                Abuja (FCT) and active projects in Niger, Kogi, Kaduna, Lagos and Rivers States. From
                urban estates to inter-state expressways, we mobilise the right people, plant and
                materials wherever the project demands.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {SECTORS.map((s) => (
                  <li
                    key={s.label}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition hover:border-brand-200 hover:shadow-md"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                      <s.icon className="h-5 w-5" aria-hidden="true"/>
                    </span>
                    <span className="text-sm font-bold text-navy-900">{s.label}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="relative order-1 mb-10 lg:order-2 lg:mb-0">
            <img
              src={IMG.reinforce}
              alt="Aerial view of a highway through green landscape"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
            />
            <img
              src={IMG.estate}
              alt="Aerial view of a residential estate"
              loading="lazy"
              decoding="async"
              className="absolute -bottom-8 -left-4 hidden aspect-[4/3] w-48 rounded-2xl border-4 border-white object-cover shadow-xl sm:block"
            />
            <div className="absolute -top-5 right-6 rounded-xl bg-brand-600 px-5 py-3 text-white shadow-lg">
              <p className="font-display text-lg font-black leading-none">Nationwide</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-100">
                HQ: Wuye, Abuja
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative scroll-mt-24 bg-sand-50 py-20 sm:py-28">
        <div className="bg-blueprint-light absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="What We Do"
              title={
                <>
                  Our <span className="text-brand-600">Services</span>
                </>
              }
              description="End-to-end engineering and construction services — from the first sketch to the final handover."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 100}>
                <div className="group h-full rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-600/10">
                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-brand-50 text-brand-600 transition duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <s.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold uppercase leading-snug text-navy-900">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">{s.text}</p>
                  <span className="mt-5 block h-1 w-10 rounded-full bg-brand-500 transition-all duration-300 group-hover:w-20" />
                </div>
              </Reveal>
            ))}
          </div>

          {/* Banner */}
          <Reveal className="mt-14">
            <div className="grid overflow-hidden rounded-3xl shadow-xl lg:grid-cols-3">
              <div className="relative min-h-64 lg:col-span-2">
                <img
                  src={IMG.model}
                  alt="Construction cranes at sunset"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/70 to-navy-900/30" />
                <div className="relative p-8 sm:p-12">
                  <h3 className="max-w-md font-display text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
                    From planning to handover — one team, one standard
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                    Design, supervision and construction under a single accountable roof.
                  </p>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-brand-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Start Your Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="relative min-h-56">
                <img
                  src={IMG.bridge}
                  alt="Bridge construction over a river"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-navy-950/45" />
                <p className="absolute bottom-4 left-4 right-4 text-sm font-bold uppercase tracking-wider text-white">
                  Bridge &amp; crossing works
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capacity / technical expertise */}
      <section id="expertise" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Our Capacity"
                title={
                  <>
                    Technical <span className="text-brand-600">Expertise</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 text-base leading-relaxed text-slate-600">
                Our engineers, supervisors and plant operators bring hands-on experience across every
                major civil discipline — backed by a modern equipment fleet and a disciplined QA/QC
                process on every site.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {CAPABILITIES.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-2.5 text-sm font-semibold text-navy-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={300}>
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
                Plant &amp; equipment
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {EQUIPMENT.map((e) => (
                  <span
                    key={e}
                    className="rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-bold text-white"
                  >
                    {e}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="relative mb-12 lg:mb-0">
            <img
              src={IMG.bulldozer}
              alt="Bulldozer carrying out earthworks on site"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
            />
            <img
              src={IMG.excavator}
              alt="Excavator and crew working on a rural site"
              loading="lazy"
              decoding="async"
              className="absolute -bottom-10 -right-3 hidden aspect-[4/3] w-48 rounded-2xl border-4 border-white object-cover shadow-xl sm:block md:w-60"
            />
            <div className="absolute -top-5 left-6 rounded-xl bg-brand-600 px-5 py-3 text-white shadow-lg">
              <p className="font-display text-lg font-black leading-none">Heavy-duty</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-100">
                Plant &amp; machinery fleet
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
