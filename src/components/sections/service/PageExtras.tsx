import type { Extra } from "@/data/pageExtras";
import { SectionHead } from "@/components/sections/heroes/parts";
import { MediaStory } from "./MediaStory";
import { MosaicSection } from "./MosaicSection";
import { ProcessRail } from "./ProcessRail";
import { ChipCloud } from "./ChipCloud";
import { PlatformMarquee } from "./PlatformMarquee";

/** The media-led sections for a page, in a fixed order: story, mosaic, list, steps, tools. */
export function PageExtras({ x, id }: { x: Extra; id: string }) {
  return (
    <>
      {x.story && <MediaStory id={`${id}-story`} {...x.story} />}
      {x.mosaic && <MosaicSection id={`${id}-mosaic`} {...x.mosaic} />}
      {x.chips && (
        <section className="container pt-24 md:pt-36" aria-labelledby={`${id}-chips`}>
          <SectionHead id={`${id}-chips`} eyebrow={x.chips.eyebrow} lines={x.chips.lines} side={x.chips.side} />
          <ChipCloud items={x.chips.items} accent />
        </section>
      )}
      {x.story2 && <MediaStory id={`${id}-story2`} {...x.story2} reverse />}
      {x.rail && <ProcessRail id={`${id}-rail`} {...x.rail} />}
      {x.tools && <PlatformMarquee {...x.tools} />}
    </>
  );
}
