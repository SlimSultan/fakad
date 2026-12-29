import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send, type LucideIcon } from "lucide-react";
import { COMPANY } from "@/data";
import { Reveal, SectionHeading } from "./ui";
import emailjs from "@emailjs/browser";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-200";

const labelCls = "mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-500";

const SERVICE_OPTIONS = [
  "General Enquiry",
  "Road & Highway Construction",
  "Building Construction",
  "Drainage & Flood Protection",
  "Engineering Consultancy",
  "Rehabilitation Works",
];

function InfoCard({
  icon: Icon,
  label,
  lines,
}: {
  icon: LucideIcon;
  label: string;
  lines: string[];
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-brand-400/40">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-300">{label}</p>
        {lines.map((l) => (
          <p key={l} className="mt-1 text-sm font-medium leading-snug text-slate-200">
            {l}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSending(true);
    setError("");

    const form = e.currentTarget;

    try {
      const response = await emailjs.send(
       import.meta.env.VITE_EMAILJS_SERVICE_ID,
       import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: (form.elements.namedItem("name") as HTMLInputElement).value,
          email: (form.elements.namedItem("email") as HTMLInputElement).value,
          phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
          service: (form.elements.namedItem("service") as HTMLSelectElement).value,
          message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      console.log("EmailJS Response:", response);

      setSent(true);
      form.reset();

    } catch (err) {
      console.error("EmailJS Error:", err);
      setError("Unable to send your message. Please try again later.");

    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-navy-900 py-20 sm:py-28">
      <div className="bg-blueprint absolute inset-0" />
      <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-brand-600/15 blur-3xl" />
      <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark
            eyebrow="Get In Touch"
            title={
              <>
                Contact <span className="text-brand-400">Us</span>
              </>
            }
            description="Tell us about your project — our team responds within one business day."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <Reveal className="space-y-4 lg:col-span-2">
            <InfoCard icon={MapPin} label="Office Address" lines={[COMPANY.address]} />
            <InfoCard
              icon={Phone}
              label="Phone Lines"
              lines={[COMPANY.phones[0], COMPANY.phones[1]]}
            />
            <InfoCard icon={Mail} label="Email" lines={COMPANY.emails} />
            <InfoCard icon={Clock} label="Working Hours" lines={[COMPANY.hours]} />
          </Reveal>

          <Reveal delay={150} className="lg:col-span-3">
            <div className="h-full rounded-3xl bg-white p-7 shadow-2xl sm:p-9">
              {sent ? (
                <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-16 w-16 text-green-500" />
                  <h3 className="mt-5 font-display text-2xl font-extrabold uppercase text-navy-900">
                    Message sent successfully
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500">
                    Thank you for reaching out to FAKAD Engineering Company Ltd. A member of our team
                    will contact you within one business day.
                  </p>
                  <button
                    onClick={() => { setSent(false); setError(""); }}
                    className="mt-7 rounded-full bg-brand-600 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelCls}>
                      Full Name *
                    </label>
                    <input id="name" name="name" autoComplete="name" required placeholder="Your full name" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelCls}>
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@example.com"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelCls}>
                      Phone Number
                    </label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+234 ..." className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="service" className={labelCls}>
                      Service Needed
                    </label>
                    <select id="service" name="service" className={inputCls} defaultValue={SERVICE_OPTIONS[0]}>
                      {SERVICE_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className={labelCls}>
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about your project — location, scope, timeline..."
                      className={`${inputCls} resize-none`}
                    />
                  </div>

                  {error && (
                    <div className="sm:col-span-2">
                      <p role="alert" className="text-sm font-medium text-red-600">{error}</p>
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={sending}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3.5 text-sm font-bold uppercase tracking-widest text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
                    >
                      {sending ? "Sending..." : "Send Message"} 
                      
                      <Send className="h-4 w-4" />

                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
