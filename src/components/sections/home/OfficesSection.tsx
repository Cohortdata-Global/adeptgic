import { OFFICES, type Office } from "@/data/offices";
import { useLocalTime } from "@/hooks/useLocalTime";
import { Reveal } from "@/components/motion/Reveal";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { cn } from "@/lib/utils";

function OfficeCard({ office, index }: { office: Office; index: number }) {
  const { time, onShift } = useLocalTime(office.timeZone);
  return (
    <Reveal delay={index * 0.08} className="group relative h-[420px] overflow-hidden rounded-2xl">
      {office.video ? (
        <LoopVideo src={office.video} poster={office.image} className="transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <img src={office.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6">
        <span className={cn("font-mono text-4xl tracking-[-0.04em]", onShift ? "text-brand" : "text-zinc-200")}>{time}</span>
        <span className="text-lg font-medium">{office.country}</span>
        <span className="text-[13px] text-zinc-400">{office.address.join(", ")}</span>
        <span className={cn("mt-2 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]", onShift ? "text-brand" : "text-zinc-500")}>
          <span className={cn("size-1.5 rounded-full", onShift ? "animate-pulse-dot bg-brand" : "bg-zinc-600")} />
          {onShift ? "On shift" : "Handed over"}
        </span>
      </div>
    </Reveal>
  );
}

/** Four offices with their live local time. */
export function OfficesSection() {
  return (
    <section className="container py-28 md:py-40" aria-labelledby="offices-title">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 id="offices-title" className="text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.05em]">
          Four offices.
          <br />
          <span className="text-zinc-600">One delivery day.</span>
        </h2>
        <p className="max-w-sm text-zinc-400">Teams in North America and India hand work across time zones, so programmes keep moving.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {OFFICES.map((o, i) => (
          <OfficeCard key={o.id} office={o} index={i} />
        ))}
      </div>
    </section>
  );
}
