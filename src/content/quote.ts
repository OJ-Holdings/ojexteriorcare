import { PRICES } from "./services";

// The choices in the quote forms. `value` is what lands in the lead, so don't reword a value: the CRM reads it.

/** Step one of the home form: photo tiles */
export const SERVICE_TILES = [
  { value: "House Washing", label: "Siding", photo: "siding-corner-after", ratio: 1 },
  { value: "Window Cleaning", label: "Windows", photo: "office-half-clean", ratio: 4 / 3 },
  { value: "Driveway Cleaning", label: "Driveway", photo: "driveway-work", ratio: 4 / 3 },
  { value: "Patio Cleaning", label: "Patio", photo: "patio-round-after", ratio: 4 / 3 },
  { value: "Deck Cleaning", label: "Deck", photo: "deck-crew", ratio: 4 / 5 },
  { value: "Sidewalk Cleaning", label: "Walkway", photo: "walk-side-after", ratio: 4 / 5 },
];

/** The rest, as small buttons under the tiles */
export const MORE_SERVICES = [
  { value: "Oil Stain Treatment", label: "Oil stains" },
  { value: "Rust Stain Treatment", label: "Rust stains" },
  { value: "Gutters / Roof (ask us)", label: "Gutters or roof" },
  { value: "Exterior Surface Washing", label: "Something else" },
];

export const SERVICE_LABEL: Record<string, string> = Object.fromEntries([...SERVICE_TILES, ...MORE_SERVICES].map((s) => [s.value, s.label]));

const PRICE_ROW: Record<string, string> = { "House Washing": "House washing", "Window Cleaning": "Windows", "Driveway Cleaning": "Driveway", "Patio Cleaning": "Patio", "Deck Cleaning": "Deck", "Sidewalk Cleaning": "Sidewalk and walkway", "Oil Stain Treatment": "Oil stains", "Rust Stain Treatment": "Rust stains" };
/** "Siding from $300, windows $75 to $250", from the published prices */
export const priceHint = (picks: string[]) =>
  picks
    .filter((p) => PRICE_ROW[p])
    .map((p, i) => `${i ? SERVICE_LABEL[p].toLowerCase() : SERVICE_LABEL[p]} ${PRICES.find((r) => r.name === PRICE_ROW[p])!.price.replace("From", "from")}`)
    .join(", ");

export const COMMERCIAL_SERVICES = [
  { value: "Storefront Window Cleaning", label: "Windows" },
  { value: "Storefront & Entryway Pressure Washing", label: "Storefront or entryway washing" },
  { value: "Sidewalk / Walkway Cleaning", label: "Sidewalks and walkways" },
  { value: "Not Sure / Multiple", label: "Not sure, or more than one" },
];
export const HEIGHTS = ["1 story", "2 stories", "3 stories", "4 or more stories", "Not sure"].map((v) => ({ value: v, label: v }));
export const WATER = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "not-sure", label: "Not sure" },
];
