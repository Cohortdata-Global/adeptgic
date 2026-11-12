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
