import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AmbientBackground } from "../components/Background";
import { Icon } from "../components/Icon";
import { delay, SectionHeading } from "../components/ui";
import dragonLogo from "../assets/alpha-auron-logo.png";
import {
  ADMISSION_OPTIONS,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  EXPERIENCE_OPTIONS,
  PHONE_DISPLAY,
  TEL_HREF,
  type ApplicationData,
} from "../lib/contact";
import { cn } from "../utils/cn";

type FormState = {
  name: string;
  mobile: string;
  email: string;
  city: string;
  qualification: string;
  experience: string;
  admission: string;
  contactMethod: "WhatsApp" | "Phone Call";
  consent: boolean;
};

type FieldKey = keyof FormState;
type Errors = Partial<Record<FieldKey, string>>;

const EMPTY: FormState = {
  name: "",
  mobile: "",
  email: "",
  city: "",
  qualification: "",
  experience: "",
  admission: "",
  contactMethod: "WhatsApp",
  consent: false,
};

// Indian mobile: 10 digits starting 6–9, optionally prefixed with +91 / 91 / 0
export function normaliseIndianMobile(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(v: FormState): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your full name.";
  else if (v.name.trim().length < 2) e.name = "Your name should be at least 2 characters.";
  if (!v.mobile.trim()) e.mobile = "Please enter your mobile number.";
  else if (!normaliseIndianMobile(v.mobile))
    e.mobile = "Enter a valid 10-digit Indian mobile number, for example 98765 43210.";
  if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address, or leave this blank.";
  if (!v.city.trim()) e.city = "Please enter your city or location.";
  if (!v.experience) e.experience = "Please select your Forex trading experience.";
  if (!v.admission) e.admission = "Please select an admission package.";
  if (!v.consent) e.consent = "Please tick the consent box so we can contact you about your enquiry.";
  return e;
}

const FIELD_ORDER: FieldKey[] = ["name", "mobile", "email", "city", "qualification", "experience", "admission", "consent"];

// The handoff tab is opened by the submit gesture, so browsers do not block it.
// Give it useful content instead of leaving the applicant looking at a blank tab.
function showWhatsAppHandoff(tab: Window, url: string) {
  try {
    const doc = tab.document;
    doc.title = "Alpha Auron Academy | Connecting to WhatsApp";
    const body = doc.body;
    const light = document.documentElement.dataset.theme === "light";
    body.style.cssText = `margin:0;min-height:100vh;display:grid;place-items:center;background:${light ? "#f7f8fa" : "#0d0d0d"};color:${light ? "#17202b" : "#fff"};font-family:Arial,sans-serif;text-align:center;padding:24px;box-sizing:border-box`;
    const main = doc.createElement("main");
    main.style.cssText = "max-width:480px;display:flex;flex-direction:column;align-items:center;gap:14px";
    const logo = doc.createElement("img");
    logo.src = dragonLogo;
    logo.alt = "Alpha Auron logo";
    logo.width = 78;
    logo.height = 78;
    const heading = doc.createElement("h1");
    heading.textContent = "Your enquiry is ready";
    heading.style.cssText = "font-size:28px;line-height:1.2;margin:8px 0 0";
    const text = doc.createElement("p");
    text.textContent = "Thank you for your interest in Alpha Auron Academy. Connecting you to the admissions team on WhatsApp...";
    text.style.cssText = `line-height:1.6;color:${light ? "#526071" : "#d1d5db"};margin:0 0 8px`;
    const link = doc.createElement("a");
    link.href = url;
    link.textContent = "Continue to WhatsApp now";
    link.style.cssText = "display:inline-block;background:#e11d2e;color:#fff;text-decoration:none;padding:15px 24px;border-radius:30px;font-weight:700";
    const call = doc.createElement("a");
    call.href = TEL_HREF;
    call.textContent = `Or call admissions: ${PHONE_DISPLAY}`;
    call.style.cssText = `color:${light ? "#881424" : "#fda4af"};font-size:14px;margin-top:8px`;
    main.append(logo, heading, text, link, call);
    body.replaceChildren(main);
    tab.opener = null;
  } catch {
    // The main page still has a WhatsApp link and call option if this tab cannot be prepared.
  }
}

function Field({
  id,
  label,
  error,
  required,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div className="group">
      <label htmlFor={id} className="mb-2 flex items-center justify-between text-sm font-medium text-white/90">
        <span>
          {label}
          {required ? <span className="ml-1 text-crimson" aria-hidden="true">*</span> : <span className="ml-2 text-xs font-normal text-mist">(optional)</span>}
        </span>
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-mist">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="field-error mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300">
          <Icon name="x" className="h-3.5 w-3.5 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (error?: string) =>
  cn(
    "w-full rounded-xl border bg-ink/70 px-4 py-3.5 text-[15px] text-white placeholder:text-mist/50 outline-none transition-all duration-300",
    "focus:-translate-y-px focus:border-crimson focus:bg-ink focus:ring-4 focus:ring-crimson/15",
    error ? "border-red-400/70 ring-2 ring-red-500/10" : "border-white/10 hover:border-white/25",
  );

export function Apply() {
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [waUrl, setWaUrl] = useState("");
  const [countdown, setCountdown] = useState(3);
  const [blocked, setBlocked] = useState(false);
  const [redirected, setRedirected] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const refs = useRef<Partial<Record<FieldKey, HTMLInputElement | HTMLSelectElement | null>>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const pendingWin = useRef<Window | null>(null);
  const redirectTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const [progress, setProgress] = useState(0);

  // Pre-select a package when a "Apply" button on the pricing cards is clicked
  useEffect(() => {
    const onClick = (e: Event) => {
      const link = (e.target as HTMLElement).closest("a[data-package]") as HTMLElement | null;
      if (!link) return;
      const kind = link.dataset.package;
      setValues((v) => ({ ...v, admission: kind === "combo" ? ADMISSION_OPTIONS[1] : ADMISSION_OPTIONS[0] }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Loading progress animation
  useEffect(() => {
    if (status !== "loading") return;
    setProgress(8);
    const t1 = setTimeout(() => setProgress(55), 150);
    const t2 = setTimeout(() => setProgress(92), 450);
    const t3 = setTimeout(() => {
      setProgress(100);
      setStatus("success");
    }, 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [status]);

  const openWhatsApp = (automatic = false) => {
    if (!waUrl) return;
    if (redirectTimer.current) clearInterval(redirectTimer.current);
    redirectTimer.current = null;
    const pre = pendingWin.current;
    if (pre && !pre.closed) {
      try {
        pre.location.href = waUrl;
        pendingWin.current = null;
        setBlocked(false);
        setRedirected(true);
        return;
      } catch {
        // If navigation is blocked, a direct click below can still open WhatsApp.
      }
    }
    if (automatic) {
      setBlocked(true);
      return;
    }
    const w = window.open(waUrl, "_blank");
    if (w) {
      try {
        w.opener = null;
      } catch {
        /* ignore */
      }
    }
    setBlocked(!w);
    if (w) setRedirected(true);
  };

  useEffect(() => {
    if (status !== "success") return;
    if (!pendingWin.current || pendingWin.current.closed) {
      setBlocked(true);
      return;
    }
    setCountdown(2);
    let n = 2;
    redirectTimer.current = setInterval(() => {
      n -= 1;
      setCountdown(n);
      if (n <= 0) {
        openWhatsApp(true);
      }
    }, 1000);
    return () => {
      if (redirectTimer.current) clearInterval(redirectTimer.current);
      redirectTimer.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const update = <K extends FieldKey>(key: K, val: FormState[K]) => {
    setValues((v) => {
      const next = { ...v, [key]: val };
      if (submitAttempted || touched[key]) setErrors(validate(next));
      return next;
    });
  };

  const blur = (key: FieldKey) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const found = validate(values);
    setErrors(found);
    const firstBad = FIELD_ORDER.find((k) => found[k]);
    if (firstBad) {
      const el = refs.current[firstBad];
      el?.focus();
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const data: ApplicationData = {
      name: values.name.trim(), mobile: values.mobile.trim(), email: values.email.trim(),
      city: values.city.trim(), qualification: values.qualification.trim(),
      experience: values.experience, admission: values.admission, contactMethod: values.contactMethod,
    };
    const url = buildWhatsAppUrl(buildWhatsAppMessage(data));
    setWaUrl(url);
    pendingWin.current = window.open("about:blank", "_blank");
    if (pendingWin.current) showWhatsAppHandoff(pendingWin.current, url);
    setBlocked(!pendingWin.current);
    setStatus("loading");
  };

  const reset = () => {
    if (redirectTimer.current) clearInterval(redirectTimer.current);
    redirectTimer.current = null;
    try {
      if (pendingWin.current && !pendingWin.current.closed && pendingWin.current.location.href === "about:blank") {
        pendingWin.current.close();
      }
    } catch {
      // The tab may already have navigated to WhatsApp.
    }
    pendingWin.current = null;
    setStatus("idle");
    setWaUrl("");
    setBlocked(false);
    setRedirected(false);
  };

  const setRef = (k: FieldKey) => (el: HTMLInputElement | HTMLSelectElement | null) => {
    refs.current[k] = el;
  };

  return (
    <section id="apply" className="relative overflow-hidden py-24 md:py-32 scroll-mt-20">
      <AmbientBackground candles intensity={0.6} />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div className="lg:pt-6">
          <SectionHeading
            align="left"
            eyebrow="Application"
            title={
              <>
                Secure your <span className="crimson-text">January 2027</span> admission
              </>
            }
            subtitle="Complete the form and we will open a WhatsApp conversation with our admissions team, with your details already filled in."
          />

          <ol className="mt-10 space-y-5">
            {[
              "Submit your application through this form.",
              "Continue to WhatsApp with your details pre-filled.",
              "Admissions shares programme, fee and batch guidance.",
              "Complete registration to receive batch confirmation.",
            ].map((t, i) => (
              <li key={t} className="reveal flex items-start gap-4" style={delay(i)}>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-crimson/15 text-xs font-bold text-crimson">
                  {i + 1}
                </span>
                <span className="pt-1 text-sm text-mist">{t}</span>
              </li>
            ))}
          </ol>

          <div className="reveal mt-10 rounded-2xl border border-crimson/25 bg-crimson/5 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-crimson">Admission options</p>
            <ul className="mt-3 space-y-2 text-sm text-white/90">
              <li className="flex justify-between gap-4"><span>Training Package</span><strong>₹4,999</strong></li>
              <li className="flex justify-between gap-4"><span>Training + Certificate Combo</span><strong>₹8,998</strong></li>
            </ul>
            <p className="mt-3 text-xs text-mist">Offer valid till 30 December 2026, 11:59 PM IST.</p>
          </div>

          <div className="reveal mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={TEL_HREF} className="btn-outline-white inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm">
              <Icon name="phone" className="h-4 w-4" /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Form card */}
        <div className="reveal animated-border">
          <div className="crimson-glow site-deep relative rounded-3xl p-6 sm:p-10">
            {status === "idle" && (
              <form ref={formRef} noValidate onSubmit={onSubmit} className="screen-fade space-y-7" aria-label="Admission application form">
                <p className="text-sm text-mist">
                  Fields marked <span className="text-crimson">*</span> are required.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                  <Field id="name" label="Full Name" required error={errors.name}>
                    <input
                      id="name"
                      ref={setRef("name")}
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => update("name", e.target.value)}
                      onBlur={() => blur("name")}
                      placeholder="As per your ID"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={inputClass(errors.name)}
                    />
                  </Field>
                  <Field id="mobile" label="Mobile Number" required error={errors.mobile} hint="Indian mobile, 10 digits. +91 is optional.">
                    <input
                      id="mobile"
                      ref={setRef("mobile")}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      value={values.mobile}
                      onChange={(e) => update("mobile", e.target.value)}
                      onBlur={() => blur("mobile")}
                      placeholder="98765 43210"
                      aria-invalid={!!errors.mobile}
                      aria-describedby={errors.mobile ? "mobile-error" : "mobile-hint"}
                      className={inputClass(errors.mobile)}
                    />
                  </Field>
                  <Field id="email" label="Email Address" error={errors.email}>
                    <input
                      id="email"
                      ref={setRef("email")}
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => update("email", e.target.value)}
                      onBlur={() => blur("email")}
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={inputClass(errors.email)}
                    />
                  </Field>
                  <Field id="city" label="City / Location" required error={errors.city}>
                    <input
                      id="city"
                      ref={setRef("city")}
                      type="text"
                      autoComplete="address-level2"
                      value={values.city}
                      onChange={(e) => update("city", e.target.value)}
                      onBlur={() => blur("city")}
                      placeholder="e.g. Punganur"
                      aria-invalid={!!errors.city}
                      aria-describedby={errors.city ? "city-error" : undefined}
                      className={inputClass(errors.city)}
                    />
                  </Field>
                  <Field id="qualification" label="Educational Qualification" error={undefined}>
                    <input
                      id="qualification"
                      type="text"
                      value={values.qualification}
                      onChange={(e) => update("qualification", e.target.value)}
                      placeholder="e.g. B.Com, B.Tech, 12th"
                      className={inputClass()}
                    />
                  </Field>
                  <Field id="experience" label="Forex Trading Experience" required error={errors.experience}>
                    <select
                      id="experience"
                      ref={setRef("experience")}
                      value={values.experience}
                      onChange={(e) => update("experience", e.target.value)}
                      onBlur={() => blur("experience")}
                      aria-invalid={!!errors.experience}
                      aria-describedby={errors.experience ? "experience-error" : undefined}
                      className={cn(inputClass(errors.experience), "select-chevron pr-11")}
                    >
                      <option value="" className="bg-ink">Select your experience</option>
                      {EXPERIENCE_OPTIONS.map((o) => (
                        <option key={o} value={o} className="bg-ink">{o}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                {/* Package selection */}
                <fieldset>
                  <legend className="mb-3 text-sm font-medium text-white/90">
                    Select Admission Package <span className="text-crimson" aria-hidden="true">*</span>
                  </legend>
                  <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-describedby={errors.admission ? "admission-error" : undefined} aria-invalid={!!errors.admission}>
                    {ADMISSION_OPTIONS.map((opt, i) => {
                      const checked = values.admission === opt;
                      return (
                        <label
                          key={opt}
                          ref={(el) => {
                            if (i === 0) refs.current.admission = (el?.querySelector("input") as HTMLInputElement) ?? null;
                          }}
                          className={cn(
                            "group relative flex cursor-pointer flex-col gap-2 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5",
                            checked ? "border-crimson bg-crimson/10 shadow-[0_0_30px_-10px_rgba(225, 29, 46,0.7)]" : "border-white/10 bg-ink/60 hover:border-crimson/40",
                          )}
                        >
                          <input
                            type="radio"
                            name="admission"
                            value={opt}
                            checked={checked}
                            onChange={() => update("admission", opt)}
                            onBlur={() => blur("admission")}
                            className="sr-only"
                          />
                          <span className="flex items-center justify-between gap-2">
                            <span className={cn("grid h-5 w-5 place-items-center rounded-full border transition", checked ? "border-crimson bg-crimson" : "border-white/30")}>
                              {checked && <span className="h-2 w-2 rounded-full bg-ink" />}
                            </span>
                            {i === 1 && <span className="rounded-full bg-crimson/15 px-2 py-0.5 text-[10px] font-bold uppercase text-red-300">Complete</span>}
                          </span>
                          <span className="text-sm font-semibold text-white">{opt.split(" – ")[0]}</span>
                          <span className="font-display text-xl font-bold text-crimson">{opt.split(" – ")[1]}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.admission && (
                    <p id="admission-error" role="alert" className="field-error mt-2 flex items-center gap-1.5 text-xs font-medium text-red-300">
                      <Icon name="x" className="h-3.5 w-3.5" /> {errors.admission}
                    </p>
                  )}
                </fieldset>

                {/* Preferred contact */}
                <fieldset>
                  <legend className="mb-3 text-sm font-medium text-white/90">Preferred contact method</legend>
                  <div className="flex flex-wrap gap-3">
                    {(["WhatsApp", "Phone Call"] as const).map((m) => (
                      <label
                        key={m}
                        className={cn(
                          "flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:border-crimson/50",
                          values.contactMethod === m ? "border-crimson bg-crimson/10 text-crimson" : "border-white/10 text-mist",
                        )}
                      >
                        <input
                          type="radio"
                          name="contactMethod"
                          value={m}
                          checked={values.contactMethod === m}
                          onChange={() => update("contactMethod", m)}
                          className="sr-only"
                        />
                        <Icon name={m === "WhatsApp" ? "whatsapp" : "phone"} className="h-4 w-4" />
                        {m}
                      </label>
                    ))}
                  </div>
                </fieldset>

                {/* Consent */}
                <div>
                  <label className={cn("flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed text-mist transition-colors", errors.consent ? "border-red-400/60 bg-red-500/5" : "border-white/10 hover:border-white/20")}>
                    <input
                      id="consent"
                      ref={setRef("consent")}
                      type="checkbox"
                      checked={values.consent}
                      onChange={(e) => update("consent", e.target.checked)}
                      onBlur={() => blur("consent")}
                      aria-invalid={!!errors.consent}
                      aria-describedby={errors.consent ? "consent-error" : undefined}
                      className="peer mt-0.5 h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-md border border-white/30 bg-ink transition checked:border-crimson checked:bg-crimson check-tick"
                    />
                    <span>
                      <span className="text-crimson" aria-hidden="true">* </span>
                      I agree to be contacted by Alpha Auron Academy regarding my course enquiry and admission.
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="consent-error" role="alert" className="field-error mt-2 flex items-center gap-1.5 text-xs font-medium text-red-300">
                      <Icon name="x" className="h-3.5 w-3.5" /> {errors.consent}
                    </p>
                  )}
                </div>

                {submitAttempted && Object.keys(errors).length > 0 && (
                  <div role="status" className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200">
                    Please correct the highlighted fields to continue.
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-crimson btn-crimson-pulse group flex w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-sm font-bold uppercase tracking-wider sm:text-base"
                >
                  Submit Application
                  <Icon name="arrow" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
                <p className="text-center text-xs text-mist">
                  Submitting an enquiry does not confirm admission. Our team will confirm your details and batch on WhatsApp or phone.
                </p>
              </form>
            )}

            {status === "loading" && (
              <div className="screen-fade flex min-h-[420px] flex-col items-center justify-center gap-7 text-center" role="status" aria-live="polite">
                <div className="relative h-20 w-20">
                  <span className="absolute inset-0 rounded-full border-2 border-white/10" />
                  <span className="loader-ring absolute inset-0 rounded-full border-2 border-transparent border-t-crimson border-r-crimson/50" />
                  <span className="absolute inset-3 rounded-full bg-crimson/10" />
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-white">Securing your enquiry…</p>
                  <p className="mt-2 text-sm text-mist">Preparing your details for the admissions team.</p>
                </div>
                <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                  <div className="h-full rounded-full bg-gradient-to-r from-crimson-soft via-crimson to-crimson-soft transition-all duration-700 ease-out" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            {status === "success" && (
              <div className="screen-fade flex min-h-[420px] flex-col items-center justify-center gap-6 text-center" role="status" aria-live="polite">
                <div className="success-pop relative grid h-24 w-24 place-items-center rounded-full bg-crimson/15 ring-4 ring-crimson/20">
                  <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
                    <path d="M12 25 21 34 37 16" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="check-draw" pathLength={30} />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white sm:text-3xl">Application ready</p>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-mist sm:text-base">
                    Thank you for your interest in Alpha Auron Academy! Your enquiry is ready. Continue to WhatsApp to connect
                    with our admissions team.
                  </p>
                </div>

                {blocked ? (
                  <div className="w-full rounded-2xl border border-crimson/30 bg-crimson/5 p-5 text-sm text-mist">
                    <p className="font-semibold text-white">WhatsApp did not open automatically.</p>
                    <p className="mt-1">Tap the button below to continue, or call our admissions line directly on {PHONE_DISPLAY}.</p>
                  </div>
                ) : redirected ? (
                  <p className="text-sm text-crimson-soft" aria-live="polite">
                    WhatsApp is opening. If it does not, use the button below or call admissions.
                  </p>
                ) : (
                  <p className="text-sm text-crimson-soft" aria-live="polite">
                    Opening WhatsApp in <span className="font-bold tabular-nums">{countdown}</span>…
                  </p>
                )}

                <div className="flex w-full flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openWhatsApp()}
                    className="btn-crimson inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-4 text-sm"
                  >
                    <Icon name="whatsapp" className="h-5 w-5" /> Continue to WhatsApp
                  </button>
                  <a
                    href={TEL_HREF}
                    className="btn-crimson inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-4 text-sm font-bold"
                  >
                    <Icon name="phone" className="h-5 w-5" /> Call Now
                  </a>
                </div>
                <button type="button" onClick={reset} className="text-xs font-medium text-mist underline-offset-4 hover:text-crimson hover:underline">
                  Edit my application
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
