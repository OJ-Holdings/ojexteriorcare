// Optional SMS opt-in for A2P 10DLC. Unchecked by default, never required, and the only
// place a quote form asks for text consent. Keep this wording identical on every form.
interface SmsConsentCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const SmsConsentCheckbox = ({ checked, onChange }: SmsConsentCheckboxProps) => (
  <label className="sms">
    <input
      type="checkbox"
      name="sms_consent"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
    />
    <span>
      Yes, text me about my quote and appointments. I agree to receive text messages from OJ
      Exterior Care, including quote follow-ups, appointment confirmations and service reminders.
      Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for
      help. Consent is not a condition of purchase.{" "}
      <a href="/privacy-policy">
        Privacy Policy
      </a>{" "}
      &amp;{" "}
      <a href="/terms-of-service">
        Terms
      </a>
      .
    </span>
  </label>
);

export default SmsConsentCheckbox;
