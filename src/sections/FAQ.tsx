import { useState } from "react";
import { AmbientBackground } from "../components/Background";
import { Icon } from "../components/Icon";
import { SectionHeading } from "../components/ui";
import { FAQS } from "../data/content";
import { WHATSAPP_BASE } from "../lib/contact";
import { cn } from "../utils/cn";

export function FAQ() {
  const [open, setOpen] = useState<Set<number>>(() => new Set());

  const toggle = (index: number) => {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section id="faq" className="relative overflow-hidden py-24 md:py-32">
      <AmbientBackground intensity={0.4} />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title={
            <>
              Everything you <span className="crimson-text">need to know</span>.
            </>
          }
          subtitle="Clear answers about the course, admission, certificates and trading risk. Open any question for details."
        />

        <div className="mt-14 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open.has(i);
            const btnId = `faq-btn-${i}`;
            const panelId = `faq-panel-${i}`;
            return (
              <div
                key={f.q}
                className={cn(
                  "rounded-2xl border transition-colors duration-300",
                  isOpen ? "border-crimson/40 bg-charcoal/80 shadow-[0_0_35px_-15px_rgba(225, 29, 46,0.5)]" : "border-white/10 bg-charcoal/40 hover:border-white/20",
                )}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="flex items-start gap-4">
                      <span className={cn("font-display text-sm font-bold transition-colors", isOpen ? "text-crimson" : "text-mist")}>
                        Q{i + 1}
                      </span>
                      <span className="font-display text-base font-semibold text-white sm:text-lg">{f.q}</span>
                    </span>
                    <span
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500",
                        isOpen ? "rotate-180 border-crimson bg-crimson text-white" : "border-white/15 text-white",
                      )}
                      aria-hidden="true"
                    >
                      <Icon name="chevron" className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={btnId} aria-hidden={!isOpen} className={cn("accordion-grid", isOpen && "is-open")}>
                  <div>
                    <p className="px-5 pb-6 pl-[3.25rem] text-sm leading-relaxed text-mist sm:px-6 sm:pl-[4.5rem] sm:text-base">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="reveal mt-10 text-center text-sm text-mist">
          Still have a question?{" "}
          <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer" className="font-semibold text-crimson underline underline-offset-4">
            Ask admissions on WhatsApp
          </a>
          .
        </p>
      </div>
    </section>
  );
}
