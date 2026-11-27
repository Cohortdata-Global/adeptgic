import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EpisodeDemo } from "@/components/sections/physical/EpisodeDemo";
import { PAI } from "@/data/physicalAi";

const POINTS = ["Robot learning datasets", "Teleoperation review", "Multimodal sensor annotation", "Human-in-the-loop evaluation", "Robotics benchmarking"];

/** Homepage: the Physical AI & Humanoid Robotics offer, with the same live episode-review console as its page hero. */
export function PhysicalAiSection() {
  return (
    <section className="container pt-24 md:pt-36" aria-labelledby="home-pai">
      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(60%_80%_at_100%_0%,rgba(255,117,0,0.14),transparent_60%)] p-5 md:p-10">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(70%_70%_at_70%_30%,black,transparent)]" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <span className="flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase text-brand">
              <span className="rounded-full bg-brand px-2 py-0.5 text-[10.5px] text-black">New</span>
              {PAI.eyebrow}
            </span>
            <motion.h2 id="home-pai" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mt-5 text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[0.98] tracking-[-0.05em]">
              Data operations for
              <br />
              <span className="text-zinc-500">robots that learn.</span>
            </motion.h2>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-zinc-400">{PAI.text}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {POINTS.map((p, i) => (
                <motion.li key={p} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.05 }} className="rounded-full border border-white/12 bg-black/30 px-3 py-1.5 text-[13px] text-zinc-300">
                  {p}
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link to="/ai-data-services/physical-ai" className="group flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-black transition-transform hover:scale-[1.03]">
                Explore Physical AI <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
              </Link>
              <Link to="/contact" className="group flex items-center gap-2 text-[15px] text-zinc-300 hover:text-white">
                Book a Discovery Workshop <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }} className="overflow-hidden rounded-[22px] border border-white/10 bg-[#0c0c0e] shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
            <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="ml-2 truncate text-[12.5px] text-zinc-400">Episode review · robot learning data</span>
              <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500">
                <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" /> Live demo
              </span>
            </div>
            <EpisodeDemo />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
