import { useEffect, useState } from "react";

/**
 * The step a form is on, with each step forward added to the browser history, so the phone's Back
 * button goes back one step instead of leaving the page.
 */
export function useSteps(first: number) {
  const [step, setStep] = useState(first);

  useEffect(() => {
    const back = (e: PopStateEvent) => {
      if (typeof e.state?.form === "number") setStep(e.state.form);
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);

  const go = (to: number) => {
    if (to > step) {
      history.replaceState({ ...history.state, form: step }, "");
      history.pushState({ form: to }, "");
      setStep(to);
    } else if (history.state?.form === step && to === step - 1) history.back();
    else setStep(to);
  };

  /** go is for the form's own buttons, setStep for jumping there from somewhere else on the page */
  return { step, go, setStep };
}
