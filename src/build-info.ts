import { getSeasonPhase, type SeasonPhase } from "@/config/season";

// What the prerendered HTML was built with. The browser's first render has to match that HTML,
// so it starts from these values and then switches to the visitor's own (see useClientValue).
// vite.config.ts fills the globals in; tests and other tools fall back to the current values.
export const BUILD_PHASE: SeasonPhase =
  typeof __BUILD_PHASE__ === "undefined" ? getSeasonPhase() : __BUILD_PHASE__;
export const BUILD_YEAR: number =
  typeof __BUILD_YEAR__ === "undefined" ? new Date().getFullYear() : __BUILD_YEAR__;
