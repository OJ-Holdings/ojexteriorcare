import { LEAD_PREFIX, WASHER_SERVICES, type SeasonPhase, type Timing } from "@/config/season";
import { loadClient } from "@/lib/quote-client";

// What the two quote forms send: one row in quote_requests and one notification email. The forms can
// look like anything, but the CRM, the email and the texting setup read these exact fields and values.
// src/lib/quote.test.ts holds them in place.

export type HomeFields = { name: string; phone: string; email: string; address: string; service_needed: string; description: string };
export const EMPTY_HOME: HomeFields = { name: "", phone: "", email: "", address: "", service_needed: "", description: "" };

export type CommercialFields = {
  business_name: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  service_needed: string;
  water_access: string;
  building_height: string;
  description: string;
};
export const EMPTY_COMMERCIAL: CommercialFields = {
  business_name: "",
  name: "",
  phone: "",
  email: "",
  address: "",
  service_needed: "",
  water_access: "",
  building_height: "",
  description: "",
};

export const MULTIPLE = "Multiple Services";

/** Seasonal tag that goes in front of the details, so it shows in the lead and the email. */
export function leadTiming(phase: SeasonPhase, service: string, timing: Timing): Timing {
  if (phase === "winter") return "spring";
  if (phase === "lastcall") return WASHER_SERVICES.includes(service) ? "spring" : timing;
  return "";
}

const email = (id: string, templateData: Record<string, unknown>) => ({
  templateName: "quote-request-notification",
  recipientEmail: "ojexteriorcare@gmail.com",
  idempotencyKey: `quote-notify-${id}`,
  templateData,
});

export function homeLead(id: string, f: HomeFields, opts: { phase: SeasonPhase; timing: Timing; smsConsent: boolean }) {
  const lt = leadTiming(opts.phase, f.service_needed, opts.timing);
  const prefix = lt ? LEAD_PREFIX[lt] : "";
  const details = f.description.trim();
  const description = prefix ? (details ? `${prefix} ${details}` : prefix) : f.description;
  return {
    spring: lt === "spring",
    row: {
      id,
      name: f.name,
      phone: f.phone,
      email: f.email || null,
      address: f.address || null,
      service_needed: f.service_needed || null,
      description: description || null,
      sms_consent: opts.smsConsent,
    },
    email: email(id, {
      name: f.name,
      phone: f.phone,
      email: f.email || "Not provided",
      address: f.address || "Not provided",
      service: f.service_needed || "Not specified",
      description: description || "No details provided",
      smsConsent: opts.smsConsent ? "Yes" : "No",
    }),
  };
}

export function commercialLead(id: string, f: CommercialFields, opts: { recurring: boolean; smsConsent: boolean }) {
  // Height goes in front of the details, so it lands in the lead and the email with no database change
  const details = f.description.trim();
  const description = f.building_height ? `[BUILDING HEIGHT: ${f.building_height}]${details ? ` ${details}` : ""}` : f.description;
  return {
    row: {
      id,
      name: f.name,
      phone: f.phone,
      email: f.email || null,
      address: f.address || null,
      service_needed: f.service_needed || null,
      description: description || null,
      sms_consent: opts.smsConsent,
      property_type: "commercial",
      business_name: f.business_name,
      water_access: f.water_access === "yes" ? true : f.water_access === "no" ? false : null,
      recurring_interest: opts.recurring,
    },
    email: email(id, {
      name: f.name,
      phone: f.phone,
      email: f.email || "Not provided",
      address: f.address || "Not provided",
      service: f.service_needed || "Not specified",
      description: description || "No details provided",
      smsConsent: opts.smsConsent ? "Yes" : "No",
      propertyType: "commercial",
      businessName: f.business_name,
      waterAccess: f.water_access === "yes" ? "Yes" : f.water_access === "no" ? "No" : "Not sure",
      recurringInterest: opts.recurring,
    }),
  };
}

type Lead = ReturnType<typeof homeLead> | ReturnType<typeof commercialLead>;

/** Saves the lead, then tries the notification email. Throws only if the lead itself didn't save. */
export async function sendLead(lead: Lead) {
  const supabase = await loadClient();
  const { error } = await supabase.from("quote_requests").insert(lead.row);
  if (error) throw error;
  try {
    const { data, error: fnError } = await supabase.functions.invoke("send-transactional-email", { body: lead.email });
    if (fnError) console.error("Email function error:", fnError);
    else console.log("Email function response:", data);
  } catch (e) {
    console.error("Email invoke exception:", e);
  }
}

/** Ten digits or more. Catches a slipped finger without arguing about dashes and brackets. */
export const phoneLooksRight = (phone: string) => phone.replace(/\D/g, "").length >= 10;
/** Email is optional, so blank is fine. Something typed has to look like an address. */
export const emailLooksRight = (email: string) => !email.trim() || /^\S+@\S+\.\S+$/.test(email.trim());
