import type { ComponentType } from "react";

export type PageModule = { default: ComponentType };

/** Which file in src/pages is behind each address. "*" is every address without a page. */
export const FILES: Record<string, string> = {
  "/": "Index",
  "/admin": "Admin",
  "/our-work": "Soon",
  "/about": "Soon",
  "/commercial": "Soon",
  "/privacy-policy": "PrivacyPolicy",
  "/terms-of-service": "TermsOfService",
  "/pressure-washing-kenosha": "locations/Kenosha",
  "/pressure-washing-racine": "Soon",
  "/pressure-washing-milwaukee": "Soon",
  "/pressure-washing-waukesha": "Soon",
  "/pressure-washing-pleasant-prairie": "Soon",
  "/pressure-washing-antioch-il": "Soon",
  "/pressure-washing-zion-il": "Soon",
  "/services/house-washing": "services/HouseWashing",
  "/services/driveway-pressure-washing": "Soon",
  "/services/walkway-cleaning": "Soon",
  "/services/patio-cleaning": "Soon",
  "/services/deck-cleaning": "Soon",
  "/services/window-cleaning": "Soon",
  "*": "NotFound",
};

/** Waiting for Jacob's go. They show a holding note, and the build refuses to go live while any are left. */
export const NOT_BUILT = Object.keys(FILES).filter((k) => FILES[k] === "Soon");

// Each page is its own download, so a visitor only gets the code for the page they opened
const modules = import.meta.glob<PageModule>(["./*.tsx", "./*/*.tsx"]);
export const loadPage = (key: string) => modules[`./${FILES[key]}.tsx`]();

/** Pages already in memory. main.tsx fills in the current one before React takes over the prerendered HTML. */
export const loaded: Record<string, ComponentType> = {};

export const pageKey = (pathname: string) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return clean in FILES ? clean : "*";
};
