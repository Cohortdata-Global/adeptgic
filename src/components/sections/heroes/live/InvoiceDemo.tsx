import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, Check, Clock3, FileText, UserCheck } from "lucide-react";
import { useStepper } from "./useStepper";
import { cn } from "@/lib/utils";

// Example invoices for the demo; fictional vendors.
const INVOICES = [
  { vendor: "Northwind Supplies", no: "INV-20417", date: "Nov 04", po: "PO-7731", amount: "$12,480.00", lines: [["Office chairs × 24", "$9,840.00"], ["Desks × 6", "$2,640.00"]], gl: "6100 · Office equipment", result: { tone: "good", icon: Check, label: "Matched and posted", note: "Three-way match passed. Scheduled for Nov 28 payment run." }, checks: ["ok", "ok", "ok"] },
  { vendor: "Acme Logistics", no: "INV-88120", date: "Nov 05", po: "PO-7790", amount: "$4,312.50", lines: [["Freight, Dallas → Toronto", "$3,950.00"], ["Fuel surcharge", "$362.50"]], gl: "5300 · Freight in", result: { tone: "warn", icon: UserCheck, label: "Routed for approval", note: "Goods receipt not found. Sent to the receiving manager." }, checks: ["ok", "warn", "ok"] },
  { vendor: "Brightline Parts", no: "INV-55302", date: "Nov 06", po: "PO-7802", amount: "$26,900.00", lines: [["Replacement units × 10", "$26,900.00"]], gl: "5200 · Parts", result: { tone: "bad", icon: AlertTriangle, label: "Held for review", note: "Vendor bank details changed two days ago. Payment held until verified." }, checks: ["ok", "ok", "bad"] },
] as const;

const CHECKS = ["PO match", "Goods receipt", "Vendor & bank check"];
const FIELDS = ["Vendor", "Invoice no.", "Amount", "GL coding"];
const tone = { ok: "text-emerald-300", warn: "text-amber-300", bad: "text-red-400", good: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300" } as const;

/** F&A hero demo: an invoice is scanned, its fields extracted, matched and checked, then posted, routed or held. */
export function InvoiceDemo() {
  const reduced = useReducedMotion();
  const { item, step, go } = useStepper(INVOICES.length, 9, 650, 3000);
  const inv = INVOICES[item];
  const fieldVals = [inv.vendor, inv.no, inv.amount, inv.gl];
  const R = inv.result;

  return (
    <div className="grid gap-4 p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:p-5">
      {/* the invoice */}
      <div className="relative overflow-hidden rounded-xl bg-[#f4f2ee] p-4 text-[11.5px] text-zinc-800">
        <AnimatePresence mode="wait">
          <motion.div key={item} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
            <div className="flex items-start justify-between">
              <span className="text-[14px] font-semibold text-zinc-900">{inv.vendor}</span>
              <span className="font-mono text-zinc-500">INVOICE</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-y-1 font-mono text-[10.5px] text-zinc-500">
              <span>No. {inv.no}</span>
              <span className="text-right">{inv.date}</span>
              <span>Ref {inv.po}</span>
              <span className="text-right">Net 30</span>
            </div>
            <div className="mt-4 border-t border-zinc-300 pt-2">
              {inv.lines.map(([d, v]) => (
                <div key={d} className="flex justify-between py-1">
                  <span>{d}</span>
                  <span className="font-mono">{v}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between border-t border-zinc-300 pt-2 text-[13px] font-semibold text-zinc-900">
              <span>Total due</span>
              <span className="font-mono">{inv.amount}</span>
            </div>
            <div className="mt-8 space-y-1.5">
              {[70, 55, 82].map((w, i) => (
                <span key={i} className="block h-1.5 rounded bg-zinc-300" style={{ width: `${w}%` }} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        {!reduced && step < 5 && (
          <motion.span
            key={`scan-${item}`}
            aria-hidden
            className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[rgba(255,117,0,0.28)] to-transparent"
            initial={{ top: "-15%" }}
            animate={{ top: "105%" }}
            transition={{ duration: 2.4, ease: "linear" }}
          />
        )}
      </div>

      {/* extraction + checks */}
      <div className="flex flex-col gap-3">
        <div className="rounded-xl border border-white/[0.08] p-3">
          <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500">
            <FileText className="size-3" /> Extracted
          </span>
          <dl className="mt-2 grid gap-1.5">
            {FIELDS.map((f, i) => (
              <div key={f} className="flex items-center justify-between gap-3 text-[12.5px]">
                <dt className="text-zinc-500">{f}</dt>
                <AnimatePresence mode="wait">
                  {step > i ? (
                    <motion.dd key={`${item}-${f}`} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="truncate font-mono text-zinc-100">
                      {fieldVals[i]}
                    </motion.dd>
                  ) : (
                    <motion.dd key="w" className="h-2.5 w-20 animate-pulse rounded bg-white/10" />
                  )}
                </AnimatePresence>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-xl border border-white/[0.08] p-3">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500">Checks</span>
          <ul className="mt-2 grid gap-1.5">
            {CHECKS.map((c, i) => {
              const shown = step > 4 + i;
              const s = inv.checks[i];
              return (
                <li key={c} className="flex items-center justify-between text-[12.5px]">
                  <span className="text-zinc-300">{c}</span>
                  {shown ? (
                    <motion.span key={`${item}-${c}`} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={cn("flex items-center gap-1", tone[s])}>
                      {s === "ok" ? <Check className="size-3.5" /> : <AlertTriangle className="size-3.5" />}
                      {s === "ok" ? "Pass" : s === "warn" ? "Missing" : "Risk"}
                    </motion.span>
                  ) : (
                    <Clock3 className="size-3.5 text-zinc-600" />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <AnimatePresence mode="wait">
          {step >= 8 ? (
            <motion.div
              key={`r-${item}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn("rounded-xl border px-3 py-2.5", R.tone === "good" ? tone.good : R.tone === "warn" ? "border-amber-300/30 bg-amber-300/10 text-amber-200" : "border-red-400/30 bg-red-400/10 text-red-300")}
            >
              <span className="flex items-center gap-2 text-[13px] font-medium">
                <R.icon className="size-4" /> {R.label}
              </span>
              <span className="mt-0.5 block text-[12px] opacity-80">{R.note}</span>
            </motion.div>
          ) : (
            <motion.div key="p" className="rounded-xl border border-dashed border-white/12 px-3 py-2.5 text-[12.5px] text-zinc-500">
              Processing…
            </motion.div>
          )}
        </AnimatePresence>
        <div className="mt-auto flex gap-1.5" role="group" aria-label="Choose an invoice">
          {INVOICES.map((x, i) => (
            <button key={x.no} type="button" onClick={() => go(i)} aria-pressed={i === item} className={cn("flex-1 truncate rounded-lg border px-2 py-1.5 font-mono text-[10.5px] transition-colors", i === item ? "border-brand/50 bg-brand/10 text-brand" : "border-white/10 text-zinc-500 hover:text-white")}>
              {x.no}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
