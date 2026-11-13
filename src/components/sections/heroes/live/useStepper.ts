import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Drives a looping demo: `item` cycles through `count` scenarios, and `step` counts up
 * from 0 to `steps` within each (one step every `stepMs`), holding at the end before moving on.
 */
export function useStepper(count: number, steps: number, stepMs = 900, holdMs = 2600, active = true) {
  const reduced = useReducedMotion();
  const [item, setItem] = useState(0);
  const [step, setStep] = useState(reduced ? steps : 0);
  useEffect(() => {
    if (reduced || !active) return undefined;
    const done = step >= steps;
    const t = window.setTimeout(
      () => {
        if (done) {
          setItem((n) => (n + 1) % count);
          setStep(0);
        } else setStep((s) => s + 1);
      },
      done ? holdMs : step === 0 ? 500 : stepMs,
    );
    return () => window.clearTimeout(t);
  }, [step, steps, count, stepMs, holdMs, reduced, active]);
  const go = (n: number) => {
    setItem(n);
    setStep(reduced ? steps : 0);
  };
  return { item, step, go };
}
