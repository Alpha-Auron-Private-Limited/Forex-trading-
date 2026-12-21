import { useState } from "react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { RISK_DISCLAIMER } from "../data/content";
import { ADDRESS, EMAIL, MAILTO_HREF, MAPS_DIRECTIONS_URL, PHONE_DISPLAY, TEL_HREF, WEBSITE_URL } from "../lib/contact";

const FOOTER_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#packages", label: "Packages" },
  { href: "#curriculum", label: "Curriculum" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

type LegalKey = "privacy" | "terms" | "risk";

const LEGAL: Record<LegalKey, { title: string; body: string[] }> = {
  privacy: {
    title: "Privacy Policy",
    body: [
      "Details you submit through the application form (name, mobile number, email, city, qualification, experience and admission choice) are used only to respond to your enquiry and arrange admission.",
      "We do not sell your personal information. For a copy of our full privacy policy or to request changes to your data, write to contact@alphaauron.com.",
    ],
  },
  terms: {
    title: "Terms and Conditions",
    body: [
      "Fees, batch dates and certificate conditions are confirmed by the admissions team during registration. Offer pricing applies to the January 2027 batch and is valid until 30 December 2026, 11:59 PM IST.",
      "Certificates are issued only when the relevant participation, completion or assessment requirements are met. For the full terms, email contact@alphaauron.com.",
    ],
  },
  risk: {
    title: "Risk Disclosure",
    body: [RISK_DISCLAIMER],
  },
};

export function Footer() {
  const [legal, setLegal] = useState<LegalKey | null>(null);

  return (
    <footer className="site-footer relative overflow-hidden border-t border-white/10 pb-32 pt-16 md:pb-16">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson/60 to-transparent" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Logo variant="mark" className="h-16" />
          <p className="mt-5 font-display text-lg font-semibold text-white">ALPHA AURON ACADEMY</p>
          <p className="mt-1 text-sm text-mist">A division of Alpha Auron Private Limited.</p>
          <p className="mt-1 text-sm text-crimson-soft">Professional Forex Education.</p>
          <p className="mt-4 text-xs uppercase tracking-[0.25em] text-mist/80">Intelligence in Every Innovation</p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-mist transition hover:text-crimson">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">Legal</p>
          <ul className="mt-5 space-y-3 text-sm">
            {(
              [
                ["privacy", "Privacy Policy"],
                ["terms", "Terms and Conditions"],
                ["risk", "Risk Disclosure"],
              ] as [LegalKey, string][]
            ).map(([key, label]) => (
              <li key={key}>
                <button type="button" onClick={() => setLegal(key)} className="text-left text-mist transition hover:text-crimson">
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 text-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">Get in touch</p>
          <a href={MAILTO_HREF} className="flex items-center gap-3 text-mist transition hover:text-white">
            <Icon name="mail" className="h-4 w-4 text-crimson" /> {EMAIL}
          </a>
          <a href={TEL_HREF} className="flex items-center gap-3 text-mist transition hover:text-white">
            <Icon name="phone" className="h-4 w-4 text-crimson" /> {PHONE_DISPLAY}
          </a>
          <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-mist transition hover:text-white">
            <Icon name="globe" className="h-4 w-4 text-crimson" /> alphaauron.com
          </a>
          <a
            href={MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-mist transition hover:text-white"
            title="Open office location in Google Maps"
          >
            <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
            <span>Official address: {ADDRESS}</span>
          </a>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-xs leading-relaxed text-mist">
          <p className="mb-2 font-semibold uppercase tracking-wider text-crimson">Trading Risk Disclaimer</p>
          <p>{RISK_DISCLAIMER}</p>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-mist sm:flex-row">
          <p>© 2026–2027 Alpha Auron Private Limited. All Rights Reserved.</p>
          <p>alphaauron.com</p>
        </div>
      </div>

      {/* Legal dialog */}
      {legal && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center screen-fade"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-title"
          onClick={() => setLegal(null)}
          onKeyDown={(e) => e.key === "Escape" && setLegal(null)}
        >
          <div className="glass crimson-glow relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl p-7 sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <h2 id="legal-title" className="font-display text-2xl font-bold text-white">
                {LEGAL[legal].title}
              </h2>
              <button
                type="button"
                onClick={() => setLegal(null)}
                aria-label="Close"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-white transition hover:border-crimson hover:text-crimson"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-mist">
              {LEGAL[legal].body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <a href={MAILTO_HREF} className="btn-crimson mt-7 inline-flex rounded-full px-6 py-3 text-sm font-bold">
              Email contact@alphaauron.com
            </a>
          </div>
        </div>
      )}
    </footer>
  );
}
