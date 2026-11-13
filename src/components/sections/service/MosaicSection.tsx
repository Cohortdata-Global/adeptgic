import { SectionHead } from "@/components/sections/heroes/parts";
import { ClipMosaic, type Tile } from "./ClipMosaic";

/** A section heading over a clip-and-photo bento. */
export function MosaicSection({ id, eyebrow, lines, side, tiles }: { id: string; eyebrow: string; lines: [string, string]; side?: string; tiles: Tile[] }) {
  return (
    <section className="container pt-24 md:pt-36" aria-labelledby={id}>
      <SectionHead id={id} eyebrow={eyebrow} lines={lines} side={side} />
      <ClipMosaic tiles={tiles} />
    </section>
  );
}
