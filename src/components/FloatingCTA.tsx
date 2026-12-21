import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { PHONE_DISPLAY, TEL_HREF, WHATSAPP_BASE } from "../lib/contact";
import { cn } from "../utils/cn";

// Floating WhatsApp + Call buttons (all viewports) and a sticky mobile bottom bar with Apply Now + Call Now.
export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setVisible(window.scrollY > 320));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      {/* Floating action stack */}
      <div
        className={cn(
          "fixed bottom-24 right-4 z-40 flex flex-col items-end gap-3 transition-all duration-500 md:bottom-8 md:right-6",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        <a
          href={TEL_HREF}
          aria-label={`Call Now ${PHONE_DISPLAY}`}
          className="group flex items-center gap-2 rounded-full border border-crimson/50 bg-ink/90 py-2.5 pl-3 pr-4 text-sm font-semibold text-crimson shadow-xl shadow-black/50 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson hover:text-ink"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-crimson/15 transition group-hover:bg-ink/10">
            <Icon name="phone" className="h-4 w-4" />
          </span>
          <span className="hidden sm:inline">Call Now</span>
        </a>
        <a
          href={WHATSAPP_BASE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Alpha Auron Academy admissions"
          className="relative grid h-14 w-14 place-items-center rounded-full bg-crimson text-white shadow-xl shadow-crimson/40 transition-transform duration-300 hover:scale-110"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-crimson/40" aria-hidden="true" />
          <Icon name="whatsapp" className="relative h-7 w-7" />
        </a>
      </div>

      {/* Mobile sticky bottom bar */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/95 p-3 backdrop-blur-xl transition-transform duration-500 md:hidden",
          visible ? "translate-y-0" : "translate-y-full",
        )}
        role="region"
        aria-label="Quick actions"
      >
        <div className="grid grid-cols-2 gap-3">
          <a href="#apply" className="btn-crimson flex items-center justify-center gap-2 rounded-full px-4 py-3.5 text-sm font-bold uppercase tracking-wide">
            Apply Now
          </a>
          <a href={TEL_HREF} className="btn-outline-white flex items-center justify-center gap-2 rounded-full px-4 py-3.5 text-sm font-semibold">
            <Icon name="phone" className="h-4 w-4" /> Call Now
          </a>
        </div>
      </div>
    </>
  );
}
