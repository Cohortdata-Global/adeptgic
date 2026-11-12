import { Marquee } from "@/components/motion/Marquee";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { MARQUEE_ROWS, type MarqueeItem } from "@/data/home";
import { cn } from "@/lib/utils";

function Item({ item }: { item: MarqueeItem }) {
  if ("star" in item) return <span className="px-6 text-brand md:px-10">✳</span>;
  if ("video" in item)
    return (
      <span className="mx-4 inline-block h-14 w-28 overflow-hidden rounded-full md:mx-8 md:h-[100px] md:w-[220px]">
        <LoopVideo src={item.video} poster={item.poster} />
      </span>
    );
  if ("image" in item)
    return (
      <span className="mx-4 inline-block h-14 w-28 overflow-hidden rounded-full md:mx-8 md:h-[100px] md:w-[220px]">
        <img src={item.image} alt="" className="h-full w-full object-cover" />
      </span>
    );
  return (
    <span className={cn("whitespace-nowrap px-4 md:px-8", item.outline && "text-transparent [-webkit-text-stroke:1px_#52525b]")}>{item.text}</span>
  );
}

/** Two rows of services, solid and outline type with video pills, running in opposite directions. */
export function ServicesMarquee() {
  return (
    <section aria-label="What we do" className="flex flex-col gap-3 border-b border-white/[0.07] py-16 md:py-20">
      {MARQUEE_ROWS.map((row, r) => (
        <Marquee key={r} reverse={r === 1} duration={r === 1 ? 44 : 38} className="text-[56px] font-medium leading-none tracking-[-0.055em] md:text-[120px]">
          {row.map((item, i) => (
            <Item key={i} item={item} />
          ))}
        </Marquee>
      ))}
    </section>
  );
}
