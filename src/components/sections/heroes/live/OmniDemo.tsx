import { AnimatePresence, motion } from "framer-motion";
import { Mail, MessageCircle, Phone, Sparkles, ThumbsUp } from "lucide-react";
import { useStepper } from "./useStepper";
import { cn } from "@/lib/utils";

// Example conversations for the demo.
const CONVOS = [
  { channel: "Chat", icon: MessageCircle, who: "Jordan K.", msg: "I was charged twice for my subscription this month.", intent: "Billing · duplicate charge", sentiment: ["Frustrated", "text-red-300 border-red-400/30 bg-red-400/10"], queue: "Billing · priority", reply: "Sorry about that, Jordan. I can see two charges on Nov 3. I've refunded the duplicate; it'll show in 3–5 business days." },
  { channel: "Email", icon: Mail, who: "Elena V.", msg: "How do I add three more users to our workspace?", intent: "How-to · seats", sentiment: ["Neutral", "text-zinc-300 border-white/15 bg-white/5"], queue: "Onboarding", reply: "Hi Elena, go to Settings → Members → Invite. I've also sent a two-minute guide and raised your seat limit." },
  { channel: "Voice", icon: Phone, who: "Sam T.", msg: "Thinking of cancelling, the export keeps failing.", intent: "Churn risk · bug", sentiment: ["At risk", "text-amber-300 border-amber-300/30 bg-amber-300/10"], queue: "Retention + tech support", reply: "Logged the export bug with engineering and offered a call-back from a product specialist today." },
];

/** CXM hero demo: conversations arrive from every channel; AI tags intent and sentiment, routes them,
 *  and drafts a reply that the agent approves. */
export function OmniDemo() {
  const { item, step, go } = useStepper(CONVOS.length, 7, 750, 3000);
  const c = CONVOS[item];

  return (
    <div className="grid gap-4 p-4 md:grid-cols-[180px_minmax(0,1fr)] md:p-5">
      <ul className="flex flex-row gap-2 md:flex-col">
        {CONVOS.map((x, i) => (
          <li key={x.who} className="flex-1">
            <button type="button" onClick={() => go(i)} aria-pressed={i === item} className={cn("flex w-full items-center gap-2.5 rounded-xl border p-2.5 text-left transition-colors", i === item ? "border-brand/40 bg-brand/10" : "border-white/[0.08] hover:bg-white/[0.03]")}>
              <x.icon className={cn("size-4 shrink-0", i === item ? "text-brand" : "text-zinc-500")} />
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-[12.5px] text-zinc-200">{x.who}</span>
                <span className="text-[11px] text-zinc-500">{x.channel}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence mode="wait">
        <motion.div key={item} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.3 }} className="flex min-h-[340px] flex-col gap-3">
          <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-white/[0.08] px-3.5 py-2.5 text-[13.5px] text-zinc-100">{c.msg}</p>
          <div className="flex flex-wrap gap-2">
            {step >= 1 && (
              <motion.span initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                intent · {c.intent}
              </motion.span>
            )}
            {step >= 2 && (
              <motion.span initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className={cn("rounded-full border px-2.5 py-1 font-mono text-[11px]", c.sentiment[1])}>
                sentiment · {c.sentiment[0]}
              </motion.span>
            )}
            {step >= 3 && (
              <motion.span initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="rounded-full border border-brand/40 bg-brand/10 px-2.5 py-1 font-mono text-[11px] text-brand">
                routed → {c.queue}
              </motion.span>
            )}
          </div>
          {step >= 4 && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-dashed border-brand/40 bg-brand/[0.05] p-3">
              <span className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand">
                <Sparkles className="size-3" /> Suggested reply for the agent
              </span>
              <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-200">{c.reply}</p>
            </motion.div>
          )}
          {step >= 5 && (
            <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2.5 text-[13.5px] text-black">
              {c.reply}
            </motion.p>
          )}
          <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-3 text-[12px]">
            <span className="text-zinc-500">{step >= 5 ? "Sent by agent · reviewed" : "Agent reviewing…"}</span>
            {step >= 7 && (
              <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-1.5 text-emerald-300">
                <ThumbsUp className="size-3.5" /> Resolved · summary logged · QA sampled
              </motion.span>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
