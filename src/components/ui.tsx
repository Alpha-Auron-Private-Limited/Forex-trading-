import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { Icon } from "./Icon";
import { OFFER_DEADLINE, PHONE_DISPLAY, TEL_HREF, WHATSAPP_BASE } from "../lib/contact";
import { RISK_DISCLAIMER } from "../data/content";

// Stagger helper for reveal animations
export const delay = (i: number, step = 90): CSSProperties =>
  ({ ["--delay" as string]: `${i * step}ms` }) as CSSProperties;

// Animated number that counts up once it scrolls into view.
export function CountUp({
  to,
  duration = 1800,
  prefix = "",
  suffix = "",
  locale = true,
  className = "",
}: {
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  locale?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = () => {
      if (reduce) {
        setValue(to);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        setValue(Math.round(to * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  const text = locale ? value.toLocaleString("en-IN") : String(value);
  return (
    <span ref={ref} className={className} aria-label={`${prefix}${to.toLocaleString("en-IN")}${suffix}`}>
      <span aria-hidden="true">
        {prefix}
        {text}
        {suffix}
      </span>
    </span>
  );
}

// Countdown to a fixed deadline. Computed from the absolute timestamp, so refreshing never resets it.
export function useCountdown(target: Date) {
  const compute = () => {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    const s = Math.floor(diff / 1000);
    return {
      expired: false,
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
    };
  };
  const [state, setState] = useState(compute);
  useEffect(() => {
    const id = setInterval(() => setState(compute()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return state;
}

export function useOfferDeadline() {
  return useCountdown(OFFER_DEADLINE);
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  id?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-3xl", align === "center" ? "text-center" : "text-left")}>
      <div className={cn("reveal flex items-center gap-3", align === "center" && "justify-center")}>
        <span className="reveal-line h-px w-10 bg-gradient-to-r from-transparent to-crimson" />
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-crimson">{eyebrow}</span>
        {align === "center" && (
          <span className="reveal-line h-px w-10 bg-gradient-to-l from-transparent to-crimson" />
        )}
      </div>
      <h2
        id={id}
        className="reveal mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
        style={delay(1)}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="reveal mt-5 text-base leading-relaxed text-mist md:text-lg" style={delay(2)}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="Trading risk disclaimer"
      className={cn(
        "rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-xs leading-relaxed text-mist sm:text-sm",
        className,
      )}
    >
      <p className="mb-2 flex items-center gap-2 font-semibold uppercase tracking-wider text-crimson">
        <Icon name="shield" className="h-4 w-4" /> Risk Disclaimer
      </p>
      <p>{RISK_DISCLAIMER}</p>
    </aside>
  );
}

// Reusable call + WhatsApp pair
export function ContactButtons({ size = "md", className = "" }: { size?: "md" | "lg"; className?: string }) {
  const pad = size === "lg" ? "px-7 py-4 text-base" : "px-5 py-3 text-sm";
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      <a
        href={WHATSAPP_BASE}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("btn-crimson group inline-flex items-center justify-center gap-2 rounded-full", pad)}
      >
        <Icon name="whatsapp" className="h-5 w-5 transition-transform group-hover:scale-110" />
        WhatsApp Admissions
      </a>
      <a
        href={TEL_HREF}
        className={cn("btn-outline-white group inline-flex items-center justify-center gap-2 rounded-full", pad)}
        aria-label={`Call admissions on ${PHONE_DISPLAY}`}
      >
        <Icon name="phone" className="h-5 w-5 transition-transform group-hover:rotate-12" />
        Call {PHONE_DISPLAY}
      </a>
    </div>
  );
}
