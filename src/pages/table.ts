import type { ComponentType } from "react";

export type PageModule = { default: ComponentType };

/** Which file in src/pages is behind each address. "*" is every address without a page. */
export const FILES: Record<string, string> = {
  "/": "Index",
  "/admin": "Admin",
  "/our-work": "OurWork",
  "/about": "About",
  "/commercial": "Commercial",
  "/privacy-policy": "PrivacyPolicy",
  "/terms-of-service": "TermsOfService",
  "/pressure-washing-kenosha": "locations/Kenosha",
  "/pressure-washing-racine": "locations/Racine",
  "/pressure-washing-milwaukee": "locations/Milwaukee",
  "/pressure-washing-waukesha": "locations/Waukesha",
  "/pressure-washing-zion-il": "locations/Zion",
  "/services/house-washing": "services/HouseWashing",
  "/services/driveway-pressure-washing": "services/DrivewayPressureWashing",
  "/services/window-cleaning": "services/WindowCleaning",
  "/services/patio-cleaning": "services/PatioCleaning",
  "/services/deck-cleaning": "services/DeckCleaning",
  "*": "NotFound",
};

// Each page is its own download, so a visitor only gets the code for the page they opened
const modules = import.meta.glob<PageModule>(["./*.tsx", "./*/*.tsx"]);
export const loadPage = (key: string) => modules[`./${FILES[key]}.tsx`]();

/** Pages already in memory. main.tsx fills in the current one before React takes over the prerendered HTML. */
export const loaded: Record<string, ComponentType> = {};

export const pageKey = (pathname: string) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return clean in FILES ? clean : "*";
};
