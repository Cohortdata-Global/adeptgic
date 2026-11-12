# adeptgic.com

The Adept GIC marketing site, rebuilt from scratch.

**Stack:** React 18 · Vite · TypeScript · Tailwind CSS · shadcn/ui · Framer Motion · Three.js · Lenis.
Supabase (CRM, careers, admin) comes back later, after the frontend.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run lint
npm run preview    # serve the production build
```

## Folder structure

```
src/
  pages/                    One file per page. A page only arranges sections.
    HomePage.tsx
    ComingSoonPage.tsx      Placeholder for routes not built yet
  components/
    layout/                 Navbar (floating island: hover highlight, expanding panels, compact on scroll), Footer, SiteLayout
    sections/
      home/                 Every homepage section is its own component
        HeroSection.tsx           3D Adept mark + headline
        ServicesMarquee.tsx       Two rows of services with video pills, opposite directions
        CountersSection.tsx       Ways to start + numbers that count up
        OfferingsAccordion.tsx    Our Offerings: auto-cycling accordion
        WorkConsoleSection.tsx    Work you can see: steps drive a delivery console
        LabelledFrameSection.tsx  Boxes draw onto an aerial frame, callouts rise in
        IndustriesTrack.tsx       Endless industry cards + client names
        OfficesSection.tsx        4 offices with live local time
        CtaSection.tsx            Closing form over the twisting ribbon
    motion/                 Reusable animation pieces: Reveal, SplitWords, Marquee, LoopVideo, RibbonCanvas, Magnetic
    three/                  The 3D Adept mark (Three.js), loaded only when the hero mounts
    ui/                     shadcn components
  data/                     All copy and links: navigation, offerings, industries, offices, home
  hooks/                    useSmoothScroll, useLocalTime
  lib/utils.ts              cn() helper for class names
  styles/globals.css        Theme tokens and global styles
public/media/               Images and video (ai/, company/, brand/)
docs/                       JOURNAL.md (log of decisions), REFERENCES.md (design references)
```

Copy lives in `src/data/`, so changing wording never means touching a component.
New pages go in `src/pages/` and get their sections from `src/components/sections/<page>/`.

## Brand

- Orange `#ff7500` (`brand` in Tailwind), navy `#263a6a` (`brand-navy`).
- Fonts: Geist and Geist Mono (installed from npm, no Google Fonts request).
- Big headlines use the `text-silver` gradient; the footer wordmark uses `text-wordmark`.

## Adding a shadcn component

```bash
npx shadcn@latest add dialog
```

`components.json` is already set up for the `@/components/ui` folder.
