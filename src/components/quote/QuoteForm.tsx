import { useEffect, useRef, useState } from "react";
import { Snowflake } from "lucide-react";
import SmsConsentCheckbox from "@/components/SmsConsentCheckbox";
import { SMS } from "@/config/business";
import { SPRING_LOCKIN_EVENT, WASHER_SERVICES, type Timing } from "@/config/season";
import { MORE_SERVICES, priceHint, SERVICE_LABEL, SERVICE_TILES } from "@/content/quote";
import { usePrerenderedForm } from "@/hooks/use-prerendered-form";
import { useSeasonPhase } from "@/hooks/use-season-phase";
import { useSteps } from "@/hooks/use-steps";
import { keepDraft, readDraft } from "@/lib/draft";
import { emailLooksRight, EMPTY_HOME, homeLead, MULTIPLE, phoneLooksRight, sendLead } from "@/lib/quote";
import { useClientPreload } from "@/lib/quote-client";
import { notePicks, useServicePicks } from "@/lib/quote-picks";
import { Area, BackButton, Choices, Failed, Field, NextButton, Progress, SendButton, Sent, Step, TextTerms } from "./parts";

const list = (picks: string[]) => picks.map((p, i) => (i ? SERVICE_LABEL[p].toLowerCase() : SERVICE_LABEL[p])).join(", ");
const DRAFT = "oj_home_form";
const ORDER = [...SERVICE_TILES, ...MORE_SERVICES].map((s) => s.value);

/**
 * Two short steps: tap what's dirty, then a name and a number. `preset` is what's already picked on a
 * service page, which starts on step two. What it sends is in src/lib/quote.ts.
 */
const QuoteForm = ({ preset = [] }: { preset?: string[] }) => {
  const phase = useSeasonPhase();
  const { step, go, setStep } = useSteps(preset.length ? 1 : 0);
  const [picks, setPicks] = useState(preset);
  const [fields, setFields] = useState(EMPTY_HOME);
  const [timing, setTiming] = useState<Timing>("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [state, setState] = useState<"idle" | "busy" | "failed" | "sent">("idle");
  const [spring, setSpring] = useState(false);
  const autoNote = useRef(""); // the list we put in the notes box ourselves
  const form = useRef<HTMLFormElement>(null);
  useClientPreload(form);

  const ready = usePrerenderedForm(form, ({ timing: _timing, ...typed }, ticked) => {
    const { note, ...kept } = readDraft<typeof EMPTY_HOME & { note: string }>(DRAFT);
    autoNote.current = note ?? "";
    const known = Object.fromEntries(Object.entries({ ...kept, ...typed }).filter(([k]) => k in EMPTY_HOME));
    if (Object.keys(known).length) setFields((f) => ({ ...f, ...known }));
    const already = ORDER.filter((v) => ticked[`pick:${v}`]);
    if (already.length && already.join() !== preset.join()) choose(already);
    if (ticked.sms_consent) setSmsConsent(true);
  });

  useEffect(() => {
    if (ready && state !== "sent") keepDraft(DRAFT, { ...fields, note: autoNote.current });
  }, [ready, state, fields]);

  const service = picks.length > 1 ? MULTIPLE : (picks[0] ?? "");
  const washer = WASHER_SERVICES.includes(service);

  /** With more than one thing picked, the lead says "Multiple Services", so the notes box says which. They can edit it. */
  const choose = (next: string[], keep = true) => {
    const sorted = ORDER.filter((v) => next.includes(v));
    setPicks(sorted);
    if (keep) notePicks(sorted);
    const note = sorted.length > 1 ? list(sorted) : "";
    setFields((f) => {
      if (f.description && f.description !== autoNote.current) return f;
      autoNote.current = note;
      return { ...f, description: note };
    });
  };
  // Added from somewhere else, on this page or the one before: they've answered step one already.
  // A service page puts its own service in too, but only on its own form, not on the list they carry around.
  useServicePicks((services, arriving) => {
    choose(arriving ? [...services, ...preset] : services, !arriving);
    setStep(services.length ? 1 : 0);
  });

  useEffect(() => {
    if (phase !== "lastcall") return;
    const pickSpring = () => setTiming("spring");
    window.addEventListener(SPRING_LOCKIN_EVENT, pickSpring);
    return () => window.removeEventListener(SPRING_LOCKIN_EVENT, pickSpring);
  }, [phase]);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    if (name in errors) setErrors((x) => ({ ...x, [name]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 0) return go(1);
    const wrong: typeof errors = {};
    if (!fields.name.trim()) wrong.name = "Add your name so we know who to ask for.";
    if (!phoneLooksRight(fields.phone)) wrong.phone = "Add a phone number with the area code.";
    if (!emailLooksRight(fields.email)) wrong.email = "Check the email, or leave it blank.";
    setErrors(wrong);
    const first = Object.keys(wrong)[0];
    if (first) {
      const box = form.current?.querySelector<HTMLInputElement>(`[name="${first}"]`);
      const drawer = box?.closest("details");
      if (drawer) drawer.open = true;
      box?.focus();
      return;
    }
    setState("busy");
    try {
      // "Multiple Services" alone doesn't say which, so if they wrote their own note the list goes in front of it
      const which = picks.length > 1 ? list(picks) : "";
      const description = fields.description.includes(which) ? fields.description : `${which}. ${fields.description}`;
      const lead = homeLead(crypto.randomUUID(), { ...fields, description, service_needed: service }, { phase, timing, smsConsent });
      await sendLead(lead);
      setSpring(lead.spring);
      notePicks([]); // asked for, so the list starts over
      keepDraft(DRAFT, null);
      setState("sent");
    } catch (err) {
      console.error("Error submitting quote request:", err);
      setState("failed");
    }
  };

  if (state === "sent") {
    return (
      <Sent title="Got it. We’re on it.">
        <p>{spring ? "We’ll get back to you, usually within the hour, to put a real spring 2027 date on the calendar." : "We’ll get back to you, usually within the hour."}</p>
        <p>
          Want a faster answer? <a href={SMS}>Text us a photo</a> of what’s dirty.
        </p>
      </Sent>
    );
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="qf" aria-label="Free quote request">
      <Progress step={step} of={2} />
      <Step on={step === 0} title="What needs cleaning?" hint="Tap everything that does.">
        <Choices legend="What needs cleaning?" hideLegend options={SERVICE_TILES} picked={picks} type="checkbox" name="pick" onPick={(v) => choose(picks.includes(v) ? picks.filter((p) => p !== v) : [...picks, v])} />
        <Choices legend="Something else" hideLegend options={MORE_SERVICES} picked={picks} type="checkbox" name="pick" onPick={(v) => choose(picks.includes(v) ? picks.filter((p) => p !== v) : [...picks, v])} />
        {step === 0 && <NextButton ready={ready} quiet={!picks.length} float>{picks.length ? "Next" : "Not sure yet? Skip"}</NextButton>}
      </Step>

      <Step on={step === 1} title="Where do we send your price?">
        <p className="qf-picked">
          <span>{picks.length ? list(picks) : "Not sure yet"}</span>
          <button type="button" onClick={() => go(0)}>
            Add or change
          </button>
        </p>
        {priceHint(picks) && <p className="qf-hint">Our prices: {priceHint(picks)}. $150 minimum per visit.</p>}
        <Field id="cf-name" label="Your name" name="name" autoComplete="name" required value={fields.name} onChange={set} error={errors.name} />
        <Field id="cf-phone" label="Phone" name="phone" type="tel" autoComplete="tel" required value={fields.phone} onChange={set} error={errors.phone} hint="We’ll call you with your price, usually within the hour, or text it if you check the box below." />
        <Field id="cf-address" label="Address" optional name="address" autoComplete="street-address" value={fields.address} onChange={set} />
        {phase === "lastcall" && (
          <div className="qf-field">
            <label htmlFor="cf-timing" className="qf-label">
              When do you want it done?
            </label>
            <select id="cf-timing" name="timing" value={washer ? "spring" : timing} onChange={(e) => setTiming(e.target.value as Timing)} className="qf-input">
              <option value="">Select timing</option>
              <option value="windows" disabled={washer}>
                Before Nov 22 (window cleaning only)
              </option>
              <option value="spring">Spring 2027 (10% off)</option>
            </select>
            {washer && <p className="qf-hint">Pressure washing is done for 2026. We’ll lock in a spring date, 10% off.</p>}
          </div>
        )}
        <details className="qf-more">
          <summary>Add details: stories, number of windows, email</summary>
          <Area id="cf-desc" label="Anything we should know?" optional name="description" placeholder="2 stories, about 15 windows, green on the north side" value={fields.description} onChange={set} />
          <Field id="cf-email" label="Email" optional name="email" type="email" autoComplete="email" value={fields.email} onChange={set} error={errors.email} />
        </details>
        <SmsConsentCheckbox checked={smsConsent} onChange={setSmsConsent} />
        {phase === "winter" && (
          <p className="qf-season">
            <Snowflake aria-hidden className="w-4 h-4" /> All bookings are for spring 2027. 10% off when you book by Feb 28.
          </p>
        )}
        {state === "failed" && <Failed />}
        {step === 1 && (
          <SendButton busy={state === "busy"} ready={ready}>
            Get my free quote
          </SendButton>
        )}
        <TextTerms />
        <BackButton onClick={() => go(0)} />
      </Step>
    </form>
  );
};

export default QuoteForm;
