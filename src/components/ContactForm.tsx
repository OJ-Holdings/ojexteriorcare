import { useEffect, useRef, useState } from "react";
import { Loader2, CheckCircle2, ArrowRight, Snowflake } from "lucide-react";
import { loadClient, useClientPreload } from "@/lib/quote-client";
import { LEAD_PREFIX, SPRING_LOCKIN_EVENT, WASHER_SERVICES, type Timing } from "@/config/season";
import { PHONE_DISPLAY, SMS, TEL } from "@/config/business";
import { usePrerenderedForm } from "@/hooks/use-prerendered-form";
import { useSeasonPhase } from "@/hooks/use-season-phase";
import SmsConsentCheckbox from "@/components/SmsConsentCheckbox";

const inputClass =
  "w-full min-h-[52px] bg-carbon border border-bone/30 rounded-lg px-4 py-3 text-[1.0625rem] text-bone placeholder:text-bone-dim/70 focus:outline-none focus:border-ember focus:ring-2 focus:ring-ember/30 transition-colors";

const labelClass = "font-semibold text-bone mb-2 block";

const ContactForm = () => {
  const phase = useSeasonPhase();
  const [timing, setTiming] = useState<Timing>("");
  const [springLead, setSpringLead] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service_needed: "",
    description: "",
  });

  const formRef = useRef<HTMLFormElement>(null);
  useClientPreload(formRef);
  const ready = usePrerenderedForm(formRef, ({ timing: _timing, ...typed }, ticked) => {
    if (Object.keys(typed).length) setFormData((prev) => ({ ...prev, ...typed }));
    if (ticked.sms_consent) setSmsConsent(true);
  });

  const isWasher = WASHER_SERVICES.includes(formData.service_needed);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    // Last call: pressure washing can only be booked for spring
    if (phase === "lastcall" && e.target.name === "service_needed" && WASHER_SERVICES.includes(e.target.value)) {
      setTiming("spring");
    }
  };

  // "Lock in my spring spot" in the spring section picks the spring option here
  useEffect(() => {
    if (phase !== "lastcall") return;
    const pickSpring = () => setTiming("spring");
    window.addEventListener(SPRING_LOCKIN_EVENT, pickSpring);
    return () => window.removeEventListener(SPRING_LOCKIN_EVENT, pickSpring);
  }, [phase]);

  // Seasonal tag goes in front of the details so it shows in the lead row and the
  // notification email without any schema change. Off phase: no tag, same as before.
  const leadTiming = (): Timing => {
    if (phase === "winter") return "spring";
    if (phase === "lastcall") return isWasher ? "spring" : timing;
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const id = crypto.randomUUID();
      const lt = leadTiming();
      const prefix = lt ? LEAD_PREFIX[lt] : "";
      const details = formData.description.trim();
      const description = prefix ? (details ? `${prefix} ${details}` : prefix) : formData.description;
      const supabase = await loadClient();
      const { error } = await supabase.from("quote_requests").insert({
        id,
        name: formData.name,
        phone: formData.phone,
        email: formData.email || null,
        address: formData.address || null,
        service_needed: formData.service_needed || null,
        description: description || null,
        sms_consent: smsConsent,
      });

      if (error) throw error;

      // Try to send notification email (non-blocking)
      try {
        const { data: fnData, error: fnError } = await supabase.functions.invoke("send-transactional-email", {
          body: {
            templateName: "quote-request-notification",
            recipientEmail: "ojexteriorcare@gmail.com",
            idempotencyKey: `quote-notify-${id}`,
            templateData: {
              name: formData.name,
              phone: formData.phone,
              email: formData.email || "Not provided",
              address: formData.address || "Not provided",
              service: formData.service_needed || "Not specified",
              description: description || "No details provided",
              smsConsent: smsConsent ? "Yes" : "No",
            },
          },
        });
        if (fnError) console.error("Email function error:", fnError);
        else console.log("Email function response:", fnData);
      } catch (e) {
        console.error("Email invoke exception:", e);
      }

      setSpringLead(lt === "spring");
      setSubmitted(true);
    } catch (e) {
      const error = e as { message?: string; error_description?: string } | null;
      console.error("Error submitting quote request:", error);
      const msg = error?.message || error?.error_description || JSON.stringify(error);
      const { toast } = await import("sonner");
      toast.error(`Submit failed: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="tone-dark band">
      <div className="container grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-9 lg:gap-20">
        <div>
          <h2 className="h-lg">Get your free quote</h2>
          <p className="lede mt-4 max-w-[40ch]">Tell us what needs cleaning. We&rsquo;ll get back to you with a free, no-obligation quote, usually within the hour.</p>
          <p className="mt-6">
            <a href={TEL} className="font-display font-extrabold text-[2.2rem] leading-none hover:text-ember transition-colors">
              {PHONE_DISPLAY}
            </a>
          </p>
          <p className="small mt-2">
            Call, or{" "}
            <a href={SMS} className="a">
              text us a photo
            </a>
            .
          </p>
        </div>
        <div>
          {submitted ? (
            <div className="rounded-xl bg-carbon-2 border border-leaf/50 p-8 md:p-12" role="status">
              <span className="w-14 h-14 rounded-full bg-leaf/15 border border-leaf/30 flex items-center justify-center mb-6">
                <CheckCircle2 className="w-7 h-7 text-leaf" strokeWidth={1.5} />
              </span>
              <h3 className="h-md mb-3">Quote request received</h3>
              <p className="text-bone-dim leading-relaxed">
                {springLead
                  ? "We’ll get back to you, usually within the hour, to put a real spring 2027 date on the calendar. Thank you for choosing OJ Exterior Care."
                  : "We’ll get back to you, usually within the hour. Thank you for choosing OJ Exterior Care."}
              </p>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="rounded-xl bg-carbon-2 border border-bone/15 p-5 md:p-10"
            >
              <div className="space-y-7">
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-7">
                  <div>
                    <label htmlFor="cf-name" className={labelClass}>Name (required)</label>
                    <input
                      id="cf-name"
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="cf-phone" className={labelClass}>Phone (required)</label>
                    <input
                      id="cf-phone"
                      type="tel"
                      name="phone"
                      required
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-7">
                  <div>
                    <label htmlFor="cf-email" className={labelClass}>Email</label>
                    <input
                      id="cf-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="cf-address" className={labelClass}>Address</label>
                    <input
                      id="cf-address"
                      type="text"
                      name="address"
                      autoComplete="street-address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="123 Main St"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cf-service" className={labelClass}>Service Needed</label>
                  <select
                    id="cf-service"
                    name="service_needed"
                    value={formData.service_needed}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select a service</option>
                    <option>House Washing</option>
                    <option>Driveway Cleaning</option>
                    <option>Patio Cleaning</option>
                    <option>Sidewalk Cleaning</option>
                    <option>Deck Cleaning</option>
                    <option>Oil Stain Treatment</option>
                    <option>Rust Stain Treatment</option>
                    <option>Exterior Surface Washing</option>
                    <option>Gutters / Roof (ask us)</option>
                    <option>Window Cleaning</option>
                    <option>Multiple Services</option>
                  </select>
                </div>

                {phase === "lastcall" && (
                  <div>
                    <label htmlFor="cf-timing" className={labelClass}>When do you want it done?</label>
                    <select
                      id="cf-timing"
                      name="timing"
                      value={isWasher ? "spring" : timing}
                      onChange={(e) => setTiming(e.target.value as Timing)}
                      aria-describedby={isWasher ? "cf-timing-note" : undefined}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="">Select timing</option>
                      <option value="windows" disabled={isWasher}>Before Nov 22 (window cleaning only)</option>
                      <option value="spring">Spring 2027 (10% off)</option>
                    </select>
                    {isWasher && (
                      <p id="cf-timing-note" className="mt-2.5 flex items-start gap-2 text-sm text-ice leading-relaxed">
                        <Snowflake aria-hidden className="w-3 h-3 shrink-0 mt-0.5" />
                        Pressure washing is done for 2026. We&rsquo;ll lock in a spring date, 10% off.
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="cf-desc" className={labelClass}>Tell us about your project</label>
                  <textarea
                    id="cf-desc"
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the area to be cleaned, any specific stains, and preferred timing..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <SmsConsentCheckbox checked={smsConsent} onChange={setSmsConsent} />

                {phase === "winter" && (
                  <p className="flex items-start gap-2 text-base text-ice leading-relaxed">
                    <Snowflake aria-hidden className="w-3.5 h-3.5 shrink-0 mt-[0.2em]" />
                    All bookings are for spring 2027. 10% off when you book by Feb 28.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || !ready}
                  className="btn btn-hot w-full !min-h-[60px] !text-[1.4rem] disabled:opacity-60 disabled:cursor-wait"
                  aria-busy={loading}
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <ArrowRight className="w-5 h-5" />
                  )}
                  {loading ? "Submitting..." : "Submit Quote Request"}
                </button>

                <p className="text-bone-dim text-xs leading-relaxed text-center">
                  We only text you if you check the box above, and we never share your mobile number
                  or text consent with third parties for marketing. See our{" "}
                  <a href="/privacy-policy" className="text-ember hover:text-ember-bright underline underline-offset-2">
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a href="/terms-of-service" className="text-ember hover:text-ember-bright underline underline-offset-2">
                    Terms of Service
                  </a>
                  .
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
