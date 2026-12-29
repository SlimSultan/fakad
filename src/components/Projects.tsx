import { CheckCircle2, MapPin, Quote } from "lucide-react";
import { COMPANY, IMG, KEY_PROJECTS, PROJECTS } from "@/data";
import { Reveal, SectionHeading } from "./ui";

export default function Projects() {
  return (
    <>
      {/* Professional project experience */}
      <section id="projects" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Portfolio"
              title={
                <>
                  Professional Project <span className="text-brand-600">Experience</span>
                </>
              }
              description="Although FAKAD Engineering Company Ltd is a newly established company, our management and technical team bring extensive experience in the planning, execution and supervision of notable engineering and construction projects across Nigeria."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 100}>
                <figure className="group relative overflow-hidden rounded-2xl shadow-md">
                  <img
                    src={p.img}
                    alt={p.title}
                     loading="lazy"
                     decoding="async"
                    className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/20 to-transparent" />
                  {/* <span className="absolute left-4 top-4 rounded-full bg-brand-600/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                    Completed
                  </span> */}
                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-sm font-bold leading-snug text-white">{p.title}</p>
                    {/* <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-brand-300">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      {p.location}
                    </p> */}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          {/* Key projects list */}
          <div className="mt-24 grid items-center gap-16 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <Reveal>
                <SectionHeading
                  align="left"
                  eyebrow="Track Record"
                  title={
                    <>
                      Key Projects <span className="text-brand-600">Executed by Our Team</span>
                    </>
                  }
                />
              </Reveal>
              <Reveal delay={120}>
                <ul className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                  {KEY_PROJECTS.map((k) => (
                    <li
                      key={k}
                      className="flex items-start gap-2.5 text-sm font-medium leading-snug text-slate-600"
                    >
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                      {k}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={200} className="lg:col-span-2">
              <div className="relative mb-8">
                <img
                  src={IMG.handshake}
                  alt="Clients and partners shaking hands after a successful meeting"
                   loading="lazy"
                   decoding="async"
                  className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
                />
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-navy-900 px-6 py-3 shadow-xl">
                  <span className="font-display text-sm font-black tracking-wide text-white">
                    FAKAD <span className="text-brand-400">•</span>{" "}
                    <span className="text-brand-300">RC-8903054</span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Message from CEO */}
      <section id="ceo" className="scroll-mt-24 bg-sand-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-20 rounded-3xl border border-brand-100 bg-gradient-to-br from-white via-brand-50 to-white p-4 min-[375px]:p-8 shadow-xl shadow-brand-600/5 sm:p-12 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="relative mx-auto max-w-sm">
                <img
                  src={IMG.ceo}
                  alt={`Portrait of ${COMPANY.ceo}`}
                   loading="lazy"
                   decoding="async"
                  className="aspect-[4/5] w-full rounded-3xl object-cover object-top shadow-2xl"
                />
               <div className="relative z-10 mx-4 -mt-6 rounded-2xl bg-navy-900 px-4 py-3.5 text-center shadow-xl">
                 <p className="font-display text-base font-extrabold uppercase tracking-wide text-white">
                   {COMPANY.ceo}
                 </p>
                 <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-300 sm:tracking-[0.25em]">
                   {COMPANY.ceoRole} · FAKAD Engineering Company Ltd
                 </p>
               </div>
              </div>
            </Reveal>
            <div className="lg:col-span-3 lg:pl-6">
              <Reveal>
                <SectionHeading
                  align="left"
                  eyebrow="Leadership"
                  title={
                    <>
                      Message from the <span className="text-brand-600">CEO</span>
                    </>
                  }
                />
              </Reveal>
              <Reveal delay={120}>
                <Quote aria-hidden="true" className="mt-6 h-10 w-10 rotate-180 text-brand-300" fill="currentColor" />
                <blockquote className="mt-4 space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                  <p>
                    At <strong className="font-bold text-navy-900">FAKAD Engineering Company Ltd</strong>,
                    we are driven by a clear vision — to deliver high-quality, durable and sustainable
                    engineering solutions, and to contribute meaningfully to national development.
                  </p>
                  <p>
                    From inception, our focus has been on building a company rooted in excellence,
                    integrity and innovation. We recognise that we have successfully built an enviable
                    reputation, and I sincerely thank our clients and partners for their trust and
                    support. We look forward to building lasting partnerships with you.
                  </p>
                </blockquote>
                <p className="mt-6 font-motto text-2xl italic text-navy-900">{COMPANY.ceo}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
                  {COMPANY.ceoRole}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
