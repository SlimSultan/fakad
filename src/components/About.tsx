import { CheckCircle2, Eye, Handshake, Target, ThumbsUp, type LucideIcon } from "lucide-react";
import { CORE_VALUES, IMG, WHY_US } from "@/data";
import { Reveal, SectionHeading } from "./ui";

function CardHeader({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-900/40">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-white">
        {title}
      </h3>
    </div>
  );
}

function CorporateCard({
  icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur transition hover:border-brand-400/50">
      <CardHeader icon={icon} title={title} />
      <p className="mt-5 text-sm leading-relaxed text-slate-300">{text}</p>
    </div>
  );
}

export default function About() {
  return (
    <>
      {/* About us */}
      <section id="about" className="overflow-hidden bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal className="relative mb-12 lg:mb-0">
            <div className="absolute -left-4 -top-4 hidden h-full w-full rounded-3xl border-2 border-brand-100 sm:block" />
            <img
              src={IMG.about}
              alt="FAKAD engineers in hard hats reviewing plans on site"
              loading="lazy"
              decoding="async"
              className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
            />
            <img
              src={IMG.story}
              alt="Building under construction"
              loading="lazy"
              decoding="async"
              className="absolute -bottom-10 -right-3 hidden aspect-square w-44 rounded-2xl border-4 border-white object-cover shadow-xl sm:block md:w-56"
            />
            <div className="absolute -bottom-8 left-5 rounded-2xl bg-navy-900 px-6 py-4 shadow-xl">
              <p className="font-display text-xl font-black text-brand-400">RC-8903054</p>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.25em] text-white/70">
                CAC Registered · Abuja, Nigeria
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Who We Are"
                title={
                  <>
                    About <span className="text-brand-600">Us</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 text-base leading-relaxed text-slate-600">
                <span className="float-left mr-3 mt-1 font-display text-6xl font-black leading-[0.8] text-brand-600">
                  F
                </span>
                akad Engineering Company Ltd is a dynamic and progressive engineering company blazing
                its trail in public works, water and sustainable engineering solutions. We are a young
                management team with deep working skills and up-to-date technical know-how — driven by
                one mission: to bring an approachable, affordable standard of excellence to the building
                sector.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Since our establishment, we have built a reputation for excellence in engineering and
                construction services. Our team comprises experienced professionals dedicated to
                delivering high-quality projects on time and within budget — from lightly loaded
                structures to major infrastructure — with strict adherence to industry standards and
                regulations.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "CAC registered — RC-8903054",
                  "Multidisciplinary expert team",
                  "Quality-driven delivery",
                  "HSE-first site culture",
                ].map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-2.5 text-sm font-semibold text-navy-900"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-600"  aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={300}>
              <a
                href="#projects"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-brand-600  focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
              >
                See Our Project Experience <CheckCircle2 className="h-4 w-4"  aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Corporate statement */}
      <section id="corporate" className="relative overflow-hidden bg-navy-900 py-20 sm:py-28">
        <div className="bg-blueprint absolute inset-0" />
        <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="Our Foundation"
              title={
                <>
                  Corporate <span className="text-brand-400">Statement</span>
                </>
              }
              description="The principles that guide every project we plan, build and supervise."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <Reveal>
              <CorporateCard
                icon={Target}
                title="Our Mission"
                text="To deliver high-quality, durable and sustainable engineering solutions through professionalism, innovation and sound project management — ensuring total client satisfaction and contributing to national development."
              />
            </Reveal>
            <Reveal delay={100}>
              <CorporateCard
                icon={Eye}
                title="Our Vision"
                text="To be a leading engineering and construction company in Nigeria — recognised for excellence, integrity and innovation in every project we undertake, from Wuye, Abuja to the whole nation."
              />
            </Reveal>
            <Reveal delay={200}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur transition hover:border-brand-400/50">
                <CardHeader icon={Handshake} title="Core Values" />
                <div className="mt-5 flex flex-wrap gap-2">
                  {CORE_VALUES.map((v) => (
                    <span
                      key={v}
                      className="rounded-full border border-brand-400/30 bg-brand-500/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-200"
                    >
                      {v}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-slate-300">
                  These values shape how we treat our clients, our people and every community we
                  build in.
                </p>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-8 sm:p-8 transition hover:border-brand-400/50">
                <CardHeader icon={ThumbsUp} title="Why Choose Us" />
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {WHY_US.map((w) => (
                    <li
                      key={w}
                      className="flex items-start gap-2 text-[13px] font-medium leading-snug text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
