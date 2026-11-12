# Adept GIC website rebuild: journal

A running log of decisions and work. Newest entry at the top.

---

## 2026-11-11 (later): Homepage follows the canvas design, new navbar

**Feedback:** the homepage should be the canvas "sections below the hero" design (especially "Work you can see"), not a new layout. Navbar should be more interactive.

**Done**
- Homepage sections rebuilt from the canvas: services marquee, counters, Our offerings accordion (auto-cycles every 6s), Work you can see (steps drive the delivery console), What one labelled frame holds (boxes draw in), industries card track, offices with live clocks, closing form + ribbon, footer wordmark.
- Removed the earlier sections (Clients, Statement, stacking Offerings, Process, Showcase, Industries list).
- New navbar: floating island. Highlight slides under the hovered item, sections with links grow the island into a panel (links + video) that slides between sections, it shrinks to a compact pill with a scroll progress line after scrolling, magnetic CTA. On phones it expands into the full menu.
- Section copy and console data live in `src/data/home.ts`.

---

## 2026-11-11: React project started

**Decided**
- Stop designing on the canvas; build the site in code.
- Hero: the 3D Adept mark (orange "a", white "c") that shatters and re-forms, under a silver "Local innovation. Global impact." headline.
- The canvas "sections below the hero" were dropped. The homepage sections were redesigned in code.
- Footer ends with the big fading "Adept GIC" wordmark.

**Done**
- Vite + React + TypeScript + Tailwind + shadcn set up, with Framer Motion, Three.js and Lenis smooth scroll.
- Structure: `pages/` arrange sections, every section is a component in `components/sections/home/`, copy lives in `data/`.
- Homepage: Hero, Clients, Statement, Our Offerings (stacking cards), How we work, Inside the work (clip opens on scroll), Industries (cursor preview), Offices (live clocks), closing form with ribbon, Footer.
- Navbar with mega menus from the navigation doc, plus a mobile menu.
- Build and lint pass. Checked at 1440px and 390px.

**Open**
- Watch the 3 X references (need the clips downloaded; X blocks automated access).
- Client logo permission (TELUS Digital, iMerit).
- Contact form is not wired yet (comes with the new Supabase project).

---

## 2026-11-11: Homepage directions, round 2

**Feedback on round 1:** too generic, not enough real footage, not close enough to the old adeptgic.com. Drop the giant-type "Three Pillars" idea. Keep the Geist font and the feel of direction A.

**Done**
- Cut preview clips and stills from the cohortdata.com annotation videos (LiDAR split, segmentation, aerial tracking, waveform, point cloud, OCR) into `docs/reference/media-preview/`. Frames of every cohortdata video are in `docs/reference/cohort-video-frames/`.
- Five new directions with real footage, Adept orange (#FF7500) and the real logo: 1 Reel, 2 Sensor, 3 Bento, 4 Perspective, 5 Cinema. Round 1 is kept underneath for reference.

---

## 2026-11-11: Kick-off

**Decided**
- Rebuild adeptgic.com from scratch in this folder (`~/Desktop/adeptgic`), repo `Cohortdata-Global/adeptgic`.
  The old folder (`cms-boilerplate-tekvo-adept-gic-ecommerce`) is reference only: content, media, copy.
- Stack: React + Vite + TypeScript + Tailwind CSS + shadcn/ui. Supabase comes later, after the frontend is done.
- Structure follows cohortdata.com: `src/pages/<Page>.tsx` composes sections from `src/components/sections/`,
  with `src/components/layout/` (Navbar, Footer) and `src/data/` for copy.
- Look: dark, startup-grade (Linear, Vercel, Resend, Supercut, Dovetail), with motion and transitions.
  Not full brutalism; borrow single sections from the awwwards references.
- Three pillars: AI & Data (mainly data annotation; clients TELUS Digital and iMerit), GCC, BPO.
- Navigation and copy come from "Adept_GIC_Website_Navigation_and_Copy.docx":
  AI & Data Services | GCC Services | BPO & Managed Operations | Industries | Case Studies | Company + "Talk to an Expert".

**Done**
- Five homepage directions drawn on a design canvas: A Signal, B Follow the Sun, C Three Pillars, D Annotation Lens, E Console.

**Open questions**
- Which homepage direction (or mix) to build.
- Permission to show TELUS Digital and iMerit logos publicly.
- Brand: keep the existing Adept orange/blue logo or refresh it.

## 12 Nov 2026
- Hero bento: the static rubric tile is now `RubricCard.tsx`. It cycles through 4 reviewed items every ~4s: the prompt types in, the bars slide and change colour, the scores count up, and the verdict chip swaps. Hover pauses it; click jumps to the next item.
- Hero timing: the headline now lands first (0.1–1.1s); the orange glow and horizon line come in at 1.05s, and the bento tiles start at 1.15s. Glow toned down (0.5→0.3 alpha, shorter).
- New `OfferingsLensSection` below the offices: a round video lens that opens as you scroll and changes with the active pillar (point-cloud clip, team, BPO floor). The list auto-advances every 6s with an orange progress line; hover/click selects a pillar.
- Navbar dropdown glitch fixed: removed framer `layout` from the island (it scaled the panel contents), the panel height now follows measured content, Panel uses forwardRef so popLayout can lift the outgoing group out of flow, and hovering Case Studies closes the panel after 220ms instead of instantly.
- Replaced "What one labelled frame holds" (moved to home/old/) with `GccBuilderSection`: 4 stages auto-advance; an illustrative floor plan of 10 desk pods fills by stage; city toggle Vijayawada/Hyderabad; functions and governance lists update.
- New `BpoPhoneSection` below it: a phone plays example chat / email / IT ticket conversations while an agent console ticks procedure steps, status, escalation path and QA. Copy and media are in `src/data/gccBpo.ts`.
- The YouTube clips the user sent (The Headquarters Orbit, BuzzWorks HITEC City) are third-party promos and YouTube blocked the download; `scripts/cut-clips.sh` is ready for when licensed files are in hand.
- GCC clips: cut from "The Headquarters Orbit" YouTube tour (XJnUZL4CnzY) into public/media/gcc/ (tower 4s, floor 10s, cabins 10s, rows 8s; branded shots and the café skipped). Used as per-stage backgrounds in GccBuilderSection, the hero GCC tile, and GCC in both offerings sections. Second video (BuzzWorks) not downloaded. Third-party footage: get permission before launch.
- GCC Define stage now shows only the tower clip at full strength with a short caption; other stages keep the floor plan.
- BPO heading moved above the card, same layout as the GCC heading.
- Speed: sections below the marquee are code-split and mount only near the viewport (`Deferred`, with content-visibility:auto); `LoopVideo` attaches src/poster only within ~600px and pauses when off screen or the tab is hidden; removed CSS blur on the playing BPO video and backdrop blurs over the GCC/BPO videos. First load is now 1 JS file (119 KB gz, was 131) and 8 media requests (was every poster on the page, 28).
- GCC Define clip remade: only the single tower shot (4.97–8.13s in the source; the old cut caught the logo shot and the next shot), slowed to half speed with frame interpolation and played forward then back, giving an ~12s seamless loop (550 KB). Define now stays 9s (others 5s), with a slow zoom that lasts the whole stage.
- Removed the offerings lens section from the homepage (file kept in home/old/).
- Scroll feel: Lenis lerp 0.1 to 0.14 with autoRaf; all section chunks prefetched on idle; Deferred mounts 1600px ahead; Reveal faster (0.6s, 20px, triggers sooner); navbar blur xl to md. Judge speed with build + preview, not the dev server.
- GCC stages: hover no longer pauses the cycle; clicking a stage opens it and holds it; scrolling away resumes the cycle.
- GCC stages: a click now opens that stage and restarts its loading bar from zero, then the cycle continues (no pinning). Hover never pauses.
