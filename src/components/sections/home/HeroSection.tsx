import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { AdeptMark } from "@/components/three/AdeptMark";
import { Button } from "@/components/ui/button";

const rise = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.25 + i * 0.12, duration: 1, ease: [0.2, 0.8, 0.2, 1] } }),
};

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-title">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_34%,#15110d_0%,#060607_70%)]" />
      <div className="absolute inset-0 -z-10">
        <AdeptMark />
      </div>

      <div className="container pointer-events-none mt-auto flex flex-col items-center pb-20 pt-[52svh] text-center md:pb-24 md:pt-[50vh]">
        <h1 id="hero-title" className="text-[clamp(3rem,9vw,8.25rem)] font-medium leading-[0.95] tracking-[-0.055em]">
          <motion.span variants={rise} initial="hidden" animate="show" custom={1} className="text-silver block pb-1">
            Local innovation.
          </motion.span>
          <motion.span variants={rise} initial="hidden" animate="show" custom={2} className="text-silver block pb-1">
            Global impact.
          </motion.span>
        </h1>
        <motion.p
          variants={rise}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-6 max-w-xl text-balance text-[15px] leading-relaxed text-zinc-400 md:text-base"
        >
          Adept GIC helps enterprises prepare data for AI, build and operate global capability centres in India, and run customer and back-office workflows.
        </motion.p>
        <motion.div variants={rise} initial="hidden" animate="show" custom={4} className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link to="/contact">Talk to an Expert</Link>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <a href="#offerings">Explore Our Offerings →</a>
          </Button>
        </motion.div>
      </div>

      <div className="container pointer-events-none flex items-end justify-between pb-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-zinc-600">
        <span className="hidden md:block">Click the mark to break it</span>
        <a href="#offerings" className="pointer-events-auto flex flex-col items-center gap-2 hover:text-zinc-300">
          Scroll
          <ArrowDown className="size-3.5 animate-bounce" />
        </a>
        <span className="hidden md:block">Irving · Mississauga · Vijayawada · Hyderabad</span>
      </div>
    </section>
  );
}
