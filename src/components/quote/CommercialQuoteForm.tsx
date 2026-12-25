import { useRef, useState } from "react";
import { Snowflake } from "lucide-react";
import SmsConsentCheckbox from "@/components/SmsConsentCheckbox";
import { COMMERCIAL_SERVICES, HEIGHTS, WATER } from "@/content/quote";
import { usePrerenderedForm } from "@/hooks/use-prerendered-form";
import { useSeasonPhase } from "@/hooks/use-season-phase";
import { commercialLead, emailLooksRight, EMPTY_COMMERCIAL, phoneLooksRight, sendLead, type CommercialFields } from "@/lib/quote";
import { useClientPreload } from "@/lib/quote-client";
import { Area, BackButton, Choices, Failed, Field, NextButton, Progress, SendButton, Sent, Step, TextTerms } from "./parts";

type Key = keyof CommercialFields;
/** What each step has to have before moving on */
const NEEDS: Partial<Record<Key, string>>[] = [
  {},
  { business_name: "Add the business name.", address: "Add the building's address." },
  { name: "Add your name so we know who to ask for.", phone: "Add a phone number with the area code." },
];

const HEIGHT_HINT: Record<string, string> = {
  "3 stories": "Third-floor glass: we look first, then tell you yes or no.",
  "4 or more stories": "We're not a high-rise company, so this one may not be for us. Send it anyway and we'll tell you straight.",
};

/** The job, the building, then who to call. What it sends is in src/lib/quote.ts. */
const CommercialQuoteForm = () => {
  const [step, setStep] = useState(0);
  const [fields, setFields] = useState(EMPTY_COMMERCIAL);
  const [recurring, setRecurring] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [state, setState] = useState<"idle" | "busy" | "failed" | "sent">("idle");
  const askedHeight = useRef(false); // we ask for a height once, then let them go on without it
  const form = useRef<HTMLFormElement>(null);
  const phase = useSeasonPhase();
  useClientPreload(form);

  const ready = usePrerenderedForm(form, (typed, ticked) => {
    const known = Object.fromEntries(Object.entries(typed).filter(([k]) => k in EMPTY_COMMERCIAL));
    if (Object.keys(known).length) setFields((f) => ({ ...f, ...known }));
    if (ticked.sms_consent) setSmsConsent(true);
    if (ticked.recurring_interest) setRecurring(true);
  });

  const put = (name: Key, value: string) => {
    setFields((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  };
  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => put(e.target.name as Key, e.target.value);
  const text = (name: Key) => ({ id: `ccf-${name}`, name, value: fields[name], onChange: set, error: errors[name] });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const wrong = Object.fromEntries(Object.entries(NEEDS[step]).filter(([k]) => (k === "phone" ? !phoneLooksRight(fields.phone) : !fields[k as Key].trim())));
    if (step === 0 && !fields.building_height && !askedHeight.current) {
      askedHeight.current = true;
      wrong.building_height = "Pick a height, or Not sure.";
    }
    if (step === 2 && !emailLooksRight(fields.email)) wrong.email = "Check the email, or leave it blank.";
    setErrors(wrong);
    const first = Object.keys(wrong)[0];
    if (first) return form.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
    if (step < 2) return setStep(step + 1);
    setState("busy");
    try {
      await sendLead(commercialLead(crypto.randomUUID(), fields, { recurring, smsConsent }));
      setState("sent");
    } catch (err) {
      console.error("Error submitting commercial quote request:", err);
      setState("failed");
    }
  };

  if (state === "sent") {
    return (
      <Sent title="Got it. Thank you.">
        <p>We'll reach out to go over the building and the schedule.</p>
      </Sent>
    );
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="qf" aria-label="Commercial quote request">
      <Progress step={step} of={3} />
      <Step on={step === 0} title="What's the job?">
        <Choices legend="What needs cleaning?" options={COMMERCIAL_SERVICES} picked={[fields.service_needed]} type="radio" name="service_needed" onPick={(v) => put("service_needed", v)} />
        <Choices legend="How tall is the building?" options={HEIGHTS} picked={[fields.building_height]} type="radio" name="building_height" onPick={(v) => put("building_height", v)} error={errors.building_height} hint={HEIGHT_HINT[fields.building_height]} />
        <label className="qf-tick">
          <input type="checkbox" name="recurring_interest" checked={recurring} onChange={(e) => setRecurring(e.target.checked)} />
          <span>I'm interested in a recurring maintenance plan (monthly or quarterly), not just a one-time clean.</span>
        </label>
        {step === 0 && <NextButton ready={ready}>Next</NextButton>}
      </Step>

      <Step on={step === 1} title="Which building?">
        <Field label="Business name" autoComplete="organization" required {...text("business_name")} />
        <Field label="Address" autoComplete="street-address" required {...text("address")} />
        <p className="qf-hint">More than one building? Put the first one here and the rest in the notes.</p>
        <Choices legend="Is there an outdoor water spigot?" options={WATER} picked={[fields.water_access]} type="radio" name="water_access" onPick={(v) => put("water_access", v)} />
        {step === 1 && <NextButton ready={ready}>Next</NextButton>}
        <BackButton onClick={() => setStep(0)} />
      </Step>

      <Step on={step === 2} title="Who do we send the quote to?">
        <Field label="Your name" autoComplete="name" required {...text("name")} />
        <Field label="Phone" type="tel" autoComplete="tel" required {...text("phone")} />
        <Field label="Email" optional type="email" autoComplete="email" {...text("email")} />
        <Area label="Anything we should know?" optional placeholder="Number of windows, open hours, other addresses" {...text("description")} />
        <SmsConsentCheckbox checked={smsConsent} onChange={setSmsConsent} />
        {phase === "winter" && (
          <p className="qf-season">
            <Snowflake aria-hidden className="w-4 h-4" /> We start back up in spring 2027. Ask now and we'll put you on the calendar.
          </p>
        )}
        {state === "failed" && <Failed />}
        {step === 2 && (
          <SendButton busy={state === "busy"} ready={ready}>
            Get my commercial quote
          </SendButton>
        )}
        <TextTerms />
        <BackButton onClick={() => setStep(1)} />
      </Step>
    </form>
  );
};

export default CommercialQuoteForm;
