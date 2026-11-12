// BPO footage: four short clips cut from an operations-centre tour (0:53–1:37), no branding in frame.
// The order is shuffled once per page load, and each place on the site takes the next clip,
// so visitors see different clips and no two spots on the page repeat while there are clips to spare.

export type Clip = { video: string; poster: string };

const CLIPS: Clip[] = ["floor", "desks", "room", "typing"].map((n) => ({
  video: `/media/bpo/${n}.mp4`,
  poster: `/media/bpo/${n}.jpg`,
}));

const shuffled = [...CLIPS];
for (let i = shuffled.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
}

/** Named slots, so each place keeps its clip for the whole visit. */
const SLOTS = ["hero", "section", "offerings", "nav", "marquee"] as const;
export const bpoClip = (slot: (typeof SLOTS)[number]): Clip => shuffled[SLOTS.indexOf(slot) % shuffled.length];
