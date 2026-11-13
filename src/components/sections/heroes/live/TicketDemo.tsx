import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Bot, Check, Ticket } from "lucide-react";
import { useStepper } from "./useStepper";
import { cn } from "@/lib/utils";

const TIERS = [
  { id: "L0", who: "AI agent" },
  { id: "L1", who: "Service desk" },
  { id: "L2", who: "Senior analyst" },
  { id: "L3", who: "Specialist" },
];
// Example tickets: where each is resolved and how.
const TICKETS = [
  { no: "#4812", title: "Password reset · locked out", tier: 0, fix: "Self-service reset with MFA. Resolved in under 2 min." },
  { no: "#4813", title: "Outlook won't sync on laptop", tier: 1, fix: "Profile rebuilt remotely. User confirmed." },
  { no: "#4814", title: "VPN drops for the Toronto office", tier: 2, fix: "Gateway config corrected; monitoring added." },
  { no: "#4815", title: "File server disk at 95%", tier: 3, fix: "Escalated to the infrastructure specialist; storage extended." },
];

/** IT help desk hero demo: each ticket starts with the AI agent and climbs only as far as it needs to. */
export function TicketDemo() {
  const { item, step, go } = useStepper(TICKETS.length, 6, 750, 2600);
  const t = TICKETS[item];
  // step 0: new; 1..: climbs one tier per step until it reaches its tier; then resolved
  const at = Math.min(Math.max(step - 1, 0), t.tier);
  const resolved = step - 1 > t.tier;

  return (
    <div className="flex flex-col gap-4 p-4 md:p-5">
      <div className="flex flex-wrap gap-2">
        {TICKETS.map((x, i) => (
          <button key={x.no} type="button" onClick={() => go(i)} aria-pressed={i === item} className={cn("flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11.5px] transition-colors", i === item ? "border-brand/50 bg-brand/10 text-brand" : "border-white/12 text-zinc-500 hover:text-white")}>
            <Ticket className="size-3" />
            {x.no}
          </button>
        ))}
      </div>
      <LayoutGroup>
        <div className="grid grid-cols-4 gap-2">
          {TIERS.map((tier, i) => {
            const here = at === i && step > 0;
            const passed = step > 0 && i < at;
            return (
              <div key={tier.id} className={cn("flex min-h-[230px] flex-col gap-2 rounded-xl border p-2.5 transition-colors duration-500", here ? "border-brand/40 bg-brand/[0.06]" : passed ? "border-white/12 bg-white/[0.02]" : "border-white/[0.06]")}>
                <span className="flex items-center justify-between">
                  <span className={cn("font-mono text-[13px]", here ? "text-brand" : "text-zinc-400")}>{tier.id}</span>
                  {i === 0 && <Bot className="size-3.5 text-zinc-500" />}
                </span>
                <span className="text-[10.5px] leading-tight text-zinc-500">{tier.who}</span>
                {here && (
                  <motion.div layoutId="ticket" transition={{ type: "spring", stiffness: 260, damping: 28 }} className={cn("mt-auto rounded-lg border p-2", resolved ? "border-emerald-400/40 bg-emerald-400/10" : "border-white/15 bg-[#17171a]")}>
                    <span className="block font-mono text-[10px] text-zinc-500">{t.no}</span>
                    <span className="block text-[11.5px] leading-snug text-zinc-100">{t.title}</span>
                    {resolved && (
                      <span className="mt-1 flex items-center gap-1 text-[10.5px] text-emerald-300">
                        <Check className="size-3" /> Resolved
                      </span>
                    )}
                  </motion.div>
                )}
                {passed && <span className="mt-auto text-center font-mono text-[10px] text-zinc-600">escalated →</span>}
              </div>
            );
          })}
        </div>
      </LayoutGroup>
      <AnimatePresence mode="wait">
        <motion.p key={`${item}-${resolved}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cn("rounded-xl border px-3.5 py-2.5 text-[13px]", resolved ? "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-100" : "border-dashed border-white/12 text-zinc-500")}>
          {step === 0 ? `New ticket ${t.no} logged and classified…` : resolved ? t.fix : `Working at ${TIERS[at].id} · ${TIERS[at].who}${at < t.tier ? ", escalating" : ""}…`}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
