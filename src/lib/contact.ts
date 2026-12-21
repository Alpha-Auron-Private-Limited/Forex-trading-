// Central contact + offer configuration. Every phone / WhatsApp / call link on the site uses these values.
export const PHONE_DISPLAY = "+91 6303059843";
export const PHONE_E164 = "+916303059843";
export const TEL_HREF = "tel:+916303059843";
export const WHATSAPP_BASE = "https://wa.me/916303059843";
export const EMAIL = "contact@alphaauron.com";
export const MAILTO_HREF = "mailto:contact@alphaauron.com";
export const WEBSITE_URL = "https://alphaauron.com";
export const ADDRESS =
  "28-39/6, First Floor, Punganur, 28th Block, Kothaindlu, Madanapalli Road, Chittoor District, Andhra Pradesh – 517247, India";
export const MAPS_DIRECTIONS_URL = "https://maps.app.goo.gl/9Qiw9k2mjjan9EN47";

// Offer deadline: 30 December 2026, 11:59 PM India Standard Time (fixed instant, never resets on refresh)
export const OFFER_DEADLINE = new Date("2026-12-30T23:59:00+05:30");

export const PRICES = {
  foundation: 4999,
  professional: 9999,
  elite: 19999,
  regularCombined: 29997,
  januaryTraining: 4999,
  januaryCombo: 3999,
  januaryTotal: 8998,
  certPerPackage: 4692,
  certAllPackages: 14076,
  certComboMaxCount: 29,
};

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const ADMISSION_OPTIONS = [
  "January Training Package – ₹4,999",
  "January Training + Certificate Combo – ₹8,998",
] as const;

export const EXPERIENCE_OPTIONS = ["Complete Beginner", "Basic Knowledge", "Intermediate", "Experienced"] as const;

export type ApplicationData = {
  name: string;
  mobile: string;
  email: string;
  city: string;
  qualification: string;
  experience: string;
  admission: string;
  contactMethod: "WhatsApp" | "Phone Call";
};

export function buildWhatsAppMessage(d: ApplicationData): string {
  return [
    "Hello Alpha Auron Academy,",
    "",
    "I am interested in joining your January 2027 Forex Trading & Analysis programme.",
    "",
    "My Details:",
    `Name: ${d.name}`,
    `Mobile: ${d.mobile}`,
    `Email: ${d.email || "Not provided"}`,
    `City: ${d.city}`,
    `Qualification: ${d.qualification || "Not provided"}`,
    `Forex Experience: ${d.experience}`,
    "",
    `Selected Admission: ${d.admission}`,
    `Preferred contact: ${d.contactMethod}`,
    "",
    "Please share the admission details, batch schedule and registration process.",
    "",
    "Thank you.",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/916303059843?text=${encodeURIComponent(message)}`;
}
