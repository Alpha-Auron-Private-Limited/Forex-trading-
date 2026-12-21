import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { FloatingCTA } from "./components/FloatingCTA";
import { Hero } from "./sections/Hero";
import { Offer } from "./sections/Offer";
import { Overview, WhatStudentsReceive } from "./sections/Overview";
import { Packages } from "./sections/Packages";
import { Curriculum } from "./sections/Curriculum";
import { Schedule } from "./sections/Schedule";
import { Certificates, ComboOffer } from "./sections/Certificates";
import { Comparison } from "./sections/Comparison";
import { WhyChoose, AdmissionProcess } from "./sections/Trust";
import { Apply } from "./sections/Apply";
import { FAQ } from "./sections/FAQ";
import { FinalCTA } from "./sections/FinalCTA";
import { Contact } from "./sections/Contact";

// Global scroll behaviour: reveal-on-scroll observer + lightweight parallax variable.
function useScrollMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll<HTMLElement>(".reveal, .reveal-scale, .reveal-line");

    if (reduce) {
      targets.forEach((el) => el.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.classList.add("is-visible");
            io.unobserve(el);
            // After the entrance finishes, drop the stagger delay so hover transitions respond instantly.
            const ms = parseFloat(el.style.getPropertyValue("--delay")) || 0;
            window.setTimeout(() => el.style.setProperty("--delay", "0ms"), ms + 1100);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      targets.forEach((el) => io.observe(el));
      return () => io.disconnect();
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--sy", String(window.scrollY));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    typeof document !== "undefined" && document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );
  useScrollMotion();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f7f8fa" : "#080808");
    try {
      localStorage.setItem("aau-theme", theme);
    } catch {
      // Theme switching still works when storage is unavailable.
    }
  }, [theme]);

  return (
    <div className="relative min-h-screen bg-ink text-white">
      {/* Scroll progress indicator */}
      <div
        id="scroll-progress"
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-crimson-soft via-crimson to-crimson shadow-[0_0_12px_rgba(225, 29, 46,0.7)]"
      />

      <a
        href="#main"
        className="sr-only z-[80] rounded-full bg-crimson px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))} />

      <main id="main">
        <Hero />
        <Offer />
        <Overview />
        <Packages />
        <Curriculum />
        <Schedule />
        <WhatStudentsReceive />
        <Certificates />
        <ComboOffer />
        <Comparison />
        <WhyChoose />
        <AdmissionProcess />
        <Apply />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
