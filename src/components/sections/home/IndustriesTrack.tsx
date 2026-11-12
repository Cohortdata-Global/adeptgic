import { Link } from "react-router-dom";
import { INDUSTRIES, CLIENTS } from "@/data/industries";
import { Marquee } from "@/components/motion/Marquee";
import { Button } from "@/components/ui/button";

/** Industries: an endless card track that pauses on hover, then client names. */
export function IndustriesTrack() {
  return (
    <section className="pt-24 md:pt-40" aria-labelledby="industries-title">
      <div className="container mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 id="industries-title" className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.055em]">
          See how the work applies
          <br />
          to your <span className="font-mono font-normal tracking-[-0.07em]">industry.</span>
        </h2>
        <div className="flex gap-2.5">
          <Button asChild variant="outline">
            <Link to="/industries">Explore Industries</Link>
          </Button>
          <Button asChild>
            <Link to="/case-studies">View Case Studies</Link>
          </Button>
        </div>
      </div>

      <Marquee duration={50} pauseOnHover className="py-2.5">
        {INDUSTRIES.map((ind) => (
          <Link
            key={ind.href}
            to={ind.href}
            className="group relative mr-3.5 block h-[380px] w-[280px] flex-none overflow-hidden rounded-[20px] border border-white/[0.08] transition-transform duration-500 ease-out hover:-translate-y-2 md:h-[440px] md:w-[340px]"
          >
            <img src={ind.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/90" />
            <span className="absolute left-5 top-[18px] rounded-md bg-black/55 px-2 py-1 font-mono text-[11px]">{ind.tag}</span>
            <div className="absolute inset-x-5 bottom-5 flex flex-col gap-2">
              <b className="text-2xl font-medium tracking-[-0.03em]">{ind.name}</b>
              <span className="text-[13px] leading-normal text-zinc-300">{ind.line}</span>
            </div>
          </Link>
        ))}
      </Marquee>

      <div className="container mt-12 flex flex-wrap items-center gap-x-16 gap-y-4">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-600">Data partner to</span>
        {CLIENTS.map((c) => (
          <span key={c} className="text-[30px] font-semibold tracking-[-0.03em]">
            {c}
          </span>
        ))}
        <span className="text-[30px] font-semibold tracking-[-0.03em] text-zinc-800">[Client]</span>
        <span className="text-[30px] font-semibold tracking-[-0.03em] text-zinc-800">[Client]</span>
      </div>
    </section>
  );
}
