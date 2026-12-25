import { describe, expect, it } from "vitest";
import { commercialLead, EMPTY_COMMERCIAL, EMPTY_HOME, homeLead, phoneLooksRight } from "./quote";

const opts = { phase: "winter", timing: "", smsConsent: false } as const;
const home = { ...EMPTY_HOME, name: "Test Person", phone: "262-555-0100" };

describe("what the home form sends", () => {
  it("keeps every field, with the spring tag in front of the details", () => {
    const { row, email } = homeLead("id-1", { ...home, email: "a@b.co", address: "1 Main", service_needed: "Window Cleaning", description: " Two stories " }, { ...opts, smsConsent: true });
    expect(row).toEqual({
      id: "id-1",
      name: "Test Person",
      phone: "262-555-0100",
      email: "a@b.co",
      address: "1 Main",
      service_needed: "Window Cleaning",
      description: "[SPRING 2027 LOCK-IN, 10% OFF] Two stories",
      sms_consent: true,
    });
    expect(email).toEqual({
      templateName: "quote-request-notification",
      recipientEmail: "ojexteriorcare@gmail.com",
      idempotencyKey: "quote-notify-id-1",
      templateData: {
        name: "Test Person",
        phone: "262-555-0100",
        email: "a@b.co",
        address: "1 Main",
        service: "Window Cleaning",
        description: "[SPRING 2027 LOCK-IN, 10% OFF] Two stories",
        smsConsent: "Yes",
      },
    });
  });

  it("sends blanks the way it always has", () => {
    const { row, email } = homeLead("id-2", home, { ...opts, phase: "off" });
    expect(row).toMatchObject({ email: null, address: null, service_needed: null, description: null, sms_consent: false });
    expect(email.templateData).toMatchObject({ email: "Not provided", address: "Not provided", service: "Not specified", description: "No details provided", smsConsent: "No" });
  });

  it("tags last call windows and spring washing", () => {
    const windows = homeLead("id", { ...home, service_needed: "Window Cleaning" }, { ...opts, phase: "lastcall", timing: "windows" });
    expect(windows.row.description).toBe("[WINDOWS BEFORE NOV 22]");
    const deck = homeLead("id", { ...home, service_needed: "Deck Cleaning" }, { ...opts, phase: "lastcall", timing: "windows" });
    expect(deck.row.description).toBe("[SPRING 2027 LOCK-IN, 10% OFF]");
  });
});

describe("what the commercial form sends", () => {
  it("keeps every field, with the building height in front of the details", () => {
    const f = { ...EMPTY_COMMERCIAL, business_name: "Shop", name: "Test", phone: "2625550100", address: "1 Main", service_needed: "Not Sure / Multiple", water_access: "no", building_height: "2 stories", description: "40 windows" };
    const { row, email } = commercialLead("id-3", f, { recurring: true, smsConsent: false });
    expect(row).toEqual({
      id: "id-3",
      name: "Test",
      phone: "2625550100",
      email: null,
      address: "1 Main",
      service_needed: "Not Sure / Multiple",
      description: "[BUILDING HEIGHT: 2 stories] 40 windows",
      sms_consent: false,
      property_type: "commercial",
      business_name: "Shop",
      water_access: false,
      recurring_interest: true,
    });
    expect(email.templateData).toMatchObject({ propertyType: "commercial", businessName: "Shop", waterAccess: "No", recurringInterest: true });
  });

  it("leaves water access empty when they aren't sure", () => {
    const { row, email } = commercialLead("id", { ...EMPTY_COMMERCIAL, water_access: "not-sure" }, { recurring: false, smsConsent: false });
    expect(row.water_access).toBeNull();
    expect(row.description).toBeNull();
    expect(email.templateData).toMatchObject({ waterAccess: "Not sure" });
  });
});

it("accepts any phone format with ten digits", () => {
  for (const p of ["(262) 515-3083", "262.515.3083", "+1 262 515 3083"]) expect(phoneLooksRight(p)).toBe(true);
  expect(phoneLooksRight("515-3083")).toBe(false);
});
