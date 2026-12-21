import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { cn } from "../utils/cn";
import { PHONE_DISPLAY, TEL_HREF, WHATSAPP_BASE } from "../lib/contact";

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Course" },
  { href: "#packages", label: "Packages" },
  { href: "#curriculum", label: "Curriculum" },
  { href: "#certificates", label: "Certificates" },
  { href: "#schedule", label: "Training Schedule" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ theme, onToggleTheme }: { theme: "dark" | "light"; onToggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const bar = document.getElementById("scroll-progress");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(y > 24);
        if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Highlight the nav link for the section in view
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Close the mobile menu with Escape and lock body scroll while it is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "glass border-b border-white/10 py-2 shadow-2xl shadow-black/50" : "bg-transparent py-4",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#home" className="shrink-0" aria-label="Alpha Auron Academy – home">
          <Logo mobileMarkOnly className="h-11 sm:h-12" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "location" : undefined}
              className={cn(
                "relative rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-crimson",
                active === l.href ? "text-crimson" : "text-mist",
              )}
            >
              {l.label}
              <span
                className={cn(
                  "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-crimson transition-transform duration-500",
                  active === l.href ? "scale-x-100" : "scale-x-0",
                )}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={WHATSAPP_BASE}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with admissions on WhatsApp"
            className="hidden items-center gap-2 rounded-full border border-crimson/40 bg-crimson/10 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-crimson/20 md:inline-flex"
          >
            <Icon name="whatsapp" className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={TEL_HREF}
            aria-label={`Call ${PHONE_DISPLAY}`}
            className="hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-crimson/60 2xl:inline-flex"
          >
            <Icon name="phone" className="h-4 w-4" />
            Call Now
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={theme === "light"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-crimson hover:text-crimson"
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} className="h-5 w-5" />
          </button>
          <a
            href="#apply"
            className="btn-crimson btn-crimson-pulse inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm sm:px-5"
          >
            Apply Now
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-5 w-5">
              <span
                className={cn(
                  "absolute left-0 top-1 h-0.5 w-5 bg-white transition-all duration-300",
                  open && "top-2.5 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-2.5 h-0.5 w-5 bg-white transition-all duration-300",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-4 h-0.5 w-5 bg-white transition-all duration-300",
                  open && "top-2.5 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className={cn(
          "glass mx-3 mt-3 origin-top overflow-hidden rounded-2xl transition-all duration-500 xl:hidden",
          open ? "max-h-[90vh] opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="flex flex-col p-3">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }}
              className={cn(
                "flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-all duration-300 hover:bg-white/5 hover:text-crimson",
                open ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0",
                active === l.href ? "text-crimson" : "text-white",
              )}
            >
              {l.label}
              <Icon name="arrow" className="h-4 w-4 text-mist" />
            </a>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2 p-1">
            <a
              href={WHATSAPP_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-crimson flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm"
            >
              <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={TEL_HREF}
              className="btn-outline-white flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm"
            >
              <Icon name="phone" className="h-4 w-4" /> Call Now
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
