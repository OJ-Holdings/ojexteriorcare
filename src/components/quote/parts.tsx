import { useEffect, useRef, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import Photo from "@/components/site/Photo";
import { PHONE_DISPLAY, SMS, TEL } from "@/config/business";

type Option = { value: string; label: string; photo?: string; ratio?: number };

/** One step. All steps stay in the page, so nothing typed is lost going back and forth. */
export const Step = ({ on, title, hint, children }: { on: boolean; title: string; hint?: string; children: ReactNode }) => {
  const heading = useRef<HTMLHeadingElement>(null);
  const was = useRef(on);
  useEffect(() => {
    if (on && !was.current) {
      heading.current?.focus({ preventScroll: true });
      const card = heading.current?.closest<HTMLElement>(".qf");
      if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: "start" });
    }
    was.current = on;
  }, [on]);
  return (
    <div className="qf-step" hidden={!on}>
      <h3 ref={heading} tabIndex={-1} className="qf-title">
        {title}
      </h3>
      {hint && <p className="qf-hint">{hint}</p>}
      {children}
    </div>
  );
};

export const Progress = ({ step, of }: { step: number; of: number }) => (
  <p className="qf-progress">
    <span className="qf-bars" aria-hidden>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} data-on={i <= step} />
      ))}
    </span>
    Step {step + 1} of {of}
  </p>
);

/** Photo tiles or plain buttons. Real checkboxes and radios underneath, so keyboards and screen readers just work. */
export const Choices = ({ legend, hideLegend, options, picked, onPick, type, name, error, hint }: { error?: string; hint?: string; legend: string; hideLegend?: boolean; options: Option[]; picked: string[]; onPick: (value: string) => void; type: "checkbox" | "radio"; name: string }) => (
  <fieldset className={`qf-set ${options[0].photo ? "qf-tiles" : "qf-chips"}`}>
    <legend className={hideLegend ? "sr-only" : "qf-label"}>{legend}</legend>
    {options.map((o) => (
      <label key={o.value} className={o.photo ? "qf-tile" : "qf-chip"}>
        <input type={type} name={type === "checkbox" ? `${name}:${o.value}` : name} value={o.value} checked={picked.includes(o.value)} onChange={() => onPick(o.value)} />
        {o.photo && <Photo name={o.photo} alt="" ratio={o.ratio ?? 1} sizes="(min-width: 640px) 220px, 45vw" />}
        <span>
          <Check className="qf-check" aria-hidden strokeWidth={3} />
          {o.label}
        </span>
      </label>
    ))}
    {error && (
      <p className="qf-error" role="alert">
        {error}
      </p>
    )}
    {hint && (
      <p className="qf-hint" role="status">
        {hint}
      </p>
    )}
  </fieldset>
);

type FieldProps = { id: string; label: string; optional?: boolean; error?: string; hint?: string };
const wire = (id: string, error?: string, hint?: string) => ({ id, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined, className: "qf-input" });
const Wrap = ({ id, label, optional, error, hint, children }: FieldProps & { children: ReactNode }) => (
  <div className="qf-field">
    <label htmlFor={id} className="qf-label">
      {label} {optional && <span className="qf-optional">(optional)</span>}
    </label>
    {children}
    {hint && !error && (
      <p id={`${id}-hint`} className="qf-hint">
        {hint}
      </p>
    )}
    {error && (
      <p id={`${id}-error`} className="qf-error" role="alert">
        {error}
      </p>
    )}
  </div>
);
export const Field = ({ id, label, optional, error, hint, ...input }: FieldProps & InputHTMLAttributes<HTMLInputElement>) => (
  <Wrap {...{ id, label, optional, error, hint }}>
    <input {...wire(id, error, hint)} {...input} />
  </Wrap>
);
export const Area = ({ id, label, optional, error, ...input }: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <Wrap {...{ id, label, optional, error }}>
    <textarea rows={3} {...wire(id, error)} {...input} />
  </Wrap>
);

/** `float` keeps it on screen on a short phone, once there's something to go on with */
export const NextButton = ({ children, ready, quiet, float }: { children: ReactNode; ready: boolean; quiet?: boolean; float?: boolean }) => (
  <button type="submit" className={quiet ? "qf-go qf-quiet" : float ? "qf-go qf-float" : "qf-go"} disabled={!ready}>
    {children} <ArrowRight className="w-5 h-5" aria-hidden />
  </button>
);
export const BackButton = ({ onClick }: { onClick: () => void }) => (
  <button type="button" className="qf-back" onClick={onClick}>
    <ArrowLeft className="w-4 h-4" aria-hidden /> Back
  </button>
);
export const SendButton = ({ busy, ready, children }: { busy: boolean; ready: boolean; children: ReactNode }) => (
  <button type="submit" className="qf-go" disabled={busy || !ready} aria-busy={busy}>
    {busy && <Loader2 className="w-5 h-5 animate-spin" aria-hidden />}
    {busy ? "Sending..." : children}
  </button>
);

/** Carrier-approved wording. Goes with SmsConsentCheckbox: keep both exactly as they are. */
export const TextTerms = () => (
  <p className="qf-terms">
    We only text you if you check the box above, and we never share your mobile number or text consent with third parties for marketing. See our{" "}
    <a href="/privacy-policy" target="_blank">Privacy Policy</a> and <a href="/terms-of-service" target="_blank">Terms of Service</a>.
  </p>
);

export const Failed = () => (
  <p className="qf-error qf-failed" role="alert">
    That didn’t go through, and it’s not your fault. Call <a href={TEL}>{PHONE_DISPLAY}</a> or <a href={SMS}>text us</a> and we’ll take it from there.
  </p>
);

export const Sent = ({ title, children }: { title: string; children: ReactNode }) => {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    if (box.current && box.current.getBoundingClientRect().top < 0) box.current.scrollIntoView({ block: "center" });
  }, []);
  return (
    <div ref={box} tabIndex={-1} className="qf qf-sent" role="status">
      <span className="qf-sent-mark">
        <Check className="w-8 h-8" strokeWidth={3} aria-hidden />
      </span>
      <h3 className="qf-title">{title}</h3>
      {children}
    </div>
  );
};
