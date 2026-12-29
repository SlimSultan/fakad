import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, HardHat } from "lucide-react";
import { cn } from "@/utils/cn";
import { IMG } from "@/data";

/* Observe when an element enters the viewport (once). */
export function useInView<T extends HTMLElement = HTMLDivElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

/* Fade-up wrapper animated on scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.12);
  return (
    <div
      ref={ref}
      className={cn(
        "reveal",
        inView && "is-visible",
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  dark?: boolean;
  align?: "center" | "left";
}) {
  const centered = align === "center";
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
      <div className={cn("flex items-center gap-3", centered && "justify-center")}>
        <span className="h-0.5 w-10 bg-brand-500" />
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-500">
          {eyebrow}
        </span>
        {centered && <span className="h-0.5 w-10 bg-brand-500" />}
      </div>
      <h2
        className={cn(
          "mt-4 font-display text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-slate-300" : "text-slate-500",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function Logo({
  light = false,
  className,
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <a href="#home" className={cn("flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500",
    className)}>
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-500 to-navy-800 shadow-lg shadow-brand-600/30">
       <img
                src={IMG.logo}
                alt="Modern city skyline at dusk"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
        
        <span className="absolute inset-x-0 bottom-0 h-1 bg-brand-400" />
      </span>
      <span className="leading-none">
        <span
          className={cn(
            "block font-display text-[1.55rem] font-black tracking-tight",
            light ? "text-white" : "text-navy-900",
          )}
        >
          FAKAD
        </span>
        <span
          className={cn(
            "mt-1 block text-[8.5px] font-bold tracking-[0.3em]",
            light ? "text-brand-300" : "text-brand-600",
          )}
        >
          ENGINEERING COMPANY LTD
        </span>
        <span className="mt-0.5 block text-[8px] font-semibold tracking-[0.25em] text-slate-400">
          RC-8903054
        </span>
      </span>
    </a>
  );
}

/* Scrolling motto strip: Quality • Integrity • Professionalism */
export function MottoStrip({ className }: { className?: string }) {
  const phrase = (
    <span className="flex items-center gap-6 whitespace-nowrap pr-6 font-motto text-lg italic text-white sm:text-xl">
      Quality <i className="not-italic text-brand-200">•</i> Integrity{" "}
      <i className="not-italic text-brand-200">•</i> Professionalism{" "}
      <i className="not-italic text-brand-200">•</i>
    </span>
  );
  return (
    <div className={cn("overflow-hidden", className)}>
      <div className="animate-marquee flex w-max">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} aria-hidden="true" >
            {phrase}
          </span>
        ))}
      </div>
    </div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;
  return (
    <button
      onClick={() => {const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;    
         window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth", });
        }}
      aria-label="Back to top"
      className={cn(
        "fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/40 transition-all duration-300 hover:bg-brand-700",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
