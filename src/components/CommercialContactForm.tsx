import { useRef, useState } from "react";
import { Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { loadClient, useClientPreload } from "@/lib/quote-client";
import SmsConsentCheckbox from "@/components/SmsConsentCheckbox";
import { PHONE_DISPLAY, SMS, TEL } from "@/config/business";
import { usePrerenderedForm } from "@/hooks/use-prerendered-form";

const inputClass =
  "w-full min-h-[52px] bg-carbon border border-bone/30 rounded-lg px-4 py-3 text-[1.0625rem] text-bone placeholder:text-bone-dim/70 focus:outline-none focus:border-ember focus:ring-2 focus:ring-ember/30 transition-colors";

const labelClass = "font-semibold text-bone mb-2 block";

const CommercialContactForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [recurringInterest, setRecurringInterest] = useState(false);
  const [formData, setFormData] = useState({
    business_name: "",
    name: "",
    phone: "",
    email: "",
    address: "",
    service_needed: "",
    water_access: "",
    building_height: "",
    description: "",
  });

  const formRef = useRef<HTMLFormElement>(null);
  useClientPreload(formRef);
  const ready = usePrerenderedForm(formRef, (typed, ticked) => {
    if (Object.keys(typed).length) setFormData((prev) => ({ ...prev, ...typed }));
    if (ticked.sms_consent) setSmsConsent(true);
    if (ticked.recurring_interest) setRecurringInterest(true);
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const waterAccess =
      formData.water_access === "yes" ? true : formData.water_access === "no" ? false : null;

    try {
      const id = crypto.randomUUID();
      // Height goes in front of the details, so it lands in the lead and the email with no database change
      const details = formData.description.trim();
      const description = formData.building_height
        ? `[BUILDING HEIGHT: ${formData.building_height}]${details ? ` ${details}` : ""}`
        : formData.description;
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
        property_type: "commercial",
        business_name: formData.business_name,
        water_access: waterAccess,
        recurring_interest: recurringInterest,
      });

      if (error) throw error;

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
              propertyType: "commercial",
              businessName: formData.business_name,
              waterAccess: formData.water_access === "yes" ? "Yes" : formData.water_access === "no" ? "No" : "Not sure",
              recurringInterest,
            },
          },
        });
        if (fnError) console.error("Email function error:", fnError);
        else console.log("Email function response:", fnData);
      } catch (e) {
        console.error("Email invoke exception:", e);
      }

      setSubmitted(true);
    } catch (e) {
      const error = e as { message?: string; error_description?: string } | null;
      console.error("Error submitting commercial quote request:", error);
      const msg = error?.message || error?.error_description || JSON.stringify(error);
      const { toast } = await import("sonner");
      toast.error(`Submit failed: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="commercial-contact" className="tone-dark band">
      <div className="container grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-9 lg:gap-20">
        <div>
          <h2 className="h-lg">Get a commercial quote</h2>
          <p className="lede mt-4 max-w-[40ch]">Tell us about the property and we&rsquo;ll follow up to scope the job and put together a custom quote, one-time or recurring.</p>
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
              <h3 className="h-md mb-3">Request received</h3>
              <p className="text-bone-dim leading-relaxed">
                We&rsquo;ll reach out to discuss scope and scheduling. Thank you for considering
                OJ Exterior Care.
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
                    <label htmlFor="ccf-business" className={labelClass}>Business Name (required)</label>
                    <input
                      id="ccf-business"
                      type="text"
                      name="business_name"
                      required
                      value={formData.business_name}
                      onChange={handleChange}
                      placeholder="Your business name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ccf-name" className={labelClass}>Contact Name (required)</label>
                    <input
                      id="ccf-name"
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
                </div>

                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-7">
                  <div>
                    <label htmlFor="ccf-phone" className={labelClass}>Phone (required)</label>
                    <input
                      id="ccf-phone"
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
                  <div>
                    <label htmlFor="ccf-email" className={labelClass}>Email</label>
                    <input
                      id="ccf-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@business.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ccf-address" className={labelClass}>Business Address (required)</label>
                  <input
                    id="ccf-address"
                    type="text"
                    name="address"
                    required
                    autoComplete="street-address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="123 Main St, Kenosha, WI"
                    className={inputClass}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-7">
                  <div>
                    <label htmlFor="ccf-service" className={labelClass}>Service Needed</label>
                    <select
                      id="ccf-service"
                      name="service_needed"
                      value={formData.service_needed}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="">Select a service</option>
                      <option>Storefront Window Cleaning</option>
                      <option>Storefront &amp; Entryway Pressure Washing</option>
                      <option>Sidewalk / Walkway Cleaning</option>
                      <option>Not Sure / Multiple</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="ccf-water" className={labelClass}>Outdoor Water Spigot On Site?</label>
                    <select
                      id="ccf-water"
                      name="water_access"
                      value={formData.water_access}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="">Select an answer</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                      <option value="not-sure">Not sure</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="ccf-height" className={labelClass}>How tall is the building?</label>
                  <select
                    id="ccf-height"
                    name="building_height"
                    value={formData.building_height}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select a height</option>
                    <option>1 story</option>
                    <option>2 stories</option>
                    <option>3 stories</option>
                    <option>4 or more stories</option>
                    <option>Not sure</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ccf-desc" className={labelClass}>Tell us about the property</label>
                  <textarea
                    id="ccf-desc"
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Square footage, number of windows, current condition, preferred timing..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="recurring_interest"
                    checked={recurringInterest}
                    onChange={(e) => setRecurringInterest(e.target.checked)}
                    className="mt-0.5 w-4 h-4 shrink-0 rounded border-bone/25 bg-carbon text-ember accent-ember focus:outline-none focus:ring-2 focus:ring-ember/20"
                  />
                  <span className="text-bone-dim text-xs leading-relaxed">
                    I&rsquo;m interested in a recurring maintenance plan (monthly or quarterly),
                    not just a one-time clean.
                  </span>
                </label>

                <SmsConsentCheckbox checked={smsConsent} onChange={setSmsConsent} />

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
                  {loading ? "Submitting..." : "Request Commercial Quote"}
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

export default CommercialContactForm;
