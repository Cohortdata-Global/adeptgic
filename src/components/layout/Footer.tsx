import { Link } from "react-router-dom";
import { GCC_GROUP, NAV } from "@/data/navigation";
import { OFFICES } from "@/data/offices";

const byLabel = (l: string) => NAV.find((g) => g.label === l)!;
const COLUMNS = [byLabel("AI & Data Services"), GCC_GROUP, byLabel("BPO & Managed Operations"), byLabel("Company")];

export function Footer() {
  return (
    <footer className="relative overflow-hidden pt-20">
      <div className="container">
        <div className="grid gap-12 border-t border-white/10 pt-14 md:grid-cols-[minmax(0,1.3fr)_repeat(4,minmax(0,1fr))]">
          <div className="flex flex-col gap-5">
            <img src="/media/brand/adeptgic-logo-white.png" alt="Adept GIC" className="h-12 w-fit" />
            <p className="max-w-xs text-sm leading-relaxed text-zinc-500">
              AI and data services, GCC delivery, and managed operations.
            </p>
          </div>
          {COLUMNS.map((g) => (
            <div key={g.label} className="flex flex-col gap-3 text-sm">
              <span className="font-medium text-zinc-200">{g.label}</span>
              {g.links
                .filter((l) => l.label !== "Overview")
                .map((l) => (
                  <Link key={l.href} to={l.href} className="text-zinc-500 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                ))}
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 border-t border-white/10 pt-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {OFFICES.map((o) => (
            <div key={o.id} className="flex flex-col gap-1">
              <span className="font-medium text-zinc-200">{o.country}</span>
              <span className="text-zinc-500">{o.address.join(", ")}</span>
              <span className="font-mono text-xs text-zinc-500">{o.phone}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-600">
          <span>© {new Date().getFullYear()} Adept Global Innovation Center</span>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <Link to="/cookies" className="hover:text-white">Cookies</Link>
            <Link to="/accessibility" className="hover:text-white">Accessibility</Link>
          </div>
        </div>
      </div>

      <div aria-hidden className="text-wordmark mt-6 select-none whitespace-nowrap text-center text-[22vw] font-semibold leading-[0.78] tracking-[-0.07em]">
        Adept GIC
      </div>
    </footer>
  );
}
