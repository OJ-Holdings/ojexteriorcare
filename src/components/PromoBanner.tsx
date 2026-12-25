import { useState } from "react";
import { X } from "lucide-react";
import { BANNER } from "@/config/season";
import { useClientValue } from "@/hooks/use-client-value";
import { useSeasonPhase } from "@/hooks/use-season-phase";

// The words and the dismiss keys come from src/config/season.ts. The strip is in the prerendered HTML.
// If this visitor already closed it, a small script in the page head (see src/entry-server.tsx) hides it by
// its data-promo key before first paint, so it never flashes in and pushes the page down.
const readDismissed = (key: string) => {
  try {
    return sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
};

const PromoBanner = () => {
  const copy = BANNER[useSeasonPhase()];
  const dismissed = useClientValue(() => readDismissed(copy.dismissKey), false);
  const [closed, setClosed] = useState(false);
  if (dismissed || closed) return null;

  const dismiss = () => {
    try {
      sessionStorage.setItem(copy.dismissKey, "1");
    } catch {
      /* storage blocked: still close for this view */
    }
    setClosed(true);
  };

  return (
    <div className="promo" data-promo={copy.dismissKey}>
      <a href="#quote">
        <span className="lg:hidden">{copy.textShort}</span>
        <span className="hidden lg:inline">{copy.text}</span>
      </a>
      <button type="button" onClick={dismiss} aria-label="Close this message">
        <X size={18} aria-hidden />
      </button>
    </div>
  );
};

export default PromoBanner;
