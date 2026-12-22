import { BUILD_PHASE } from "@/build-info";
import { getSeasonPhase, type SeasonPhase } from "@/config/season";
import { useClientValue } from "@/hooks/use-client-value";

let current: SeasonPhase | undefined;
const readPhase = () => (current ??= getSeasonPhase());

/** Season phase for this page load (respects the ?season= preview override). */
export function useSeasonPhase(): SeasonPhase {
  return useClientValue(readPhase, BUILD_PHASE);
}
