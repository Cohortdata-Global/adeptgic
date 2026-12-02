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

## 12 Nov 2026 (afternoon): AI data focus
- Manager direction: data annotation is a sub-service. Homepage now leads with AI training data (collection, egocentric, face, voice).
- "Work you can see" moved to src/components/sections/data-annotation/WorkConsoleSection.tsx for the future annotation page.
- Hero big tile is now the egocentric sink clip (public/media/ai-data/ego-sink.mp4); bento narrowed to 1180px.
- New AiDataSection with 4 tabs: Face data (MediaPipe Face Landmarker live demo: podcast clip by default, Live camera on click; 478 landmarks, top 5 of 52 blendshapes), Voice data, Egocentric video (ego-fold), Task demonstrations (ego-kitchen). Copy in src/data/aiData.ts (draft).
- Face model self-hosted at public/models/face_landmarker.task; WASM from jsDelivr pinned to @mediapipe/tasks-vision 0.10.21. MediaPipe code loads only when the demo appears.
- Podcast clip cut to 6.5s (26.0–32.5s of podcast.mov, one unbroken shot) as public/media/ai-data/face-podcast.mp4. It shows Elon Musk: replace with consented footage before launch.
- Originals in public/media/datacollection-videos (podcast.mov 35s at 2960px, ego1 4.3MB) are not used by the site; move them out of public/ before deploying to keep the build light.
- AI data tabs now auto-advance (Face 11s, others 7s) with a progress bar on the active tab; click restarts that tab; the cycle holds while the live camera is on and resumes when it is off.
- Live camera is now a highlighted call to action: rotating orange border, pulsing camera icon, "Try it on your face", plus a "Try it live" button on the video. When on: "Camera on" with a red dot and "Back to sample clip".
- Client logo wall (ClientLogosSection) replaces the counters section: 14 logos cleaned (checkerboard and white backgrounds removed, trimmed) into public/media/clients, white on black; hovering raises a white panel, reveals the real colours and shows the name. List and per-logo sizes in src/data/clients.ts.
- Voice data moved to the last AI data tab. Hero bento widened to 1300px.
- Logo hover changed: cells stay black; the white logo crossfades to a colour version made for dark backgrounds (*-dark.png / telus-dark.svg: black/grey parts turned white, dark navy/green lifted). Short hover labels for long names.
- Hero client row: replaced the text names and [Client] placeholders with 4 logos (TELUS Digital, Amazio, AIxBlock, Modern Signal) under "AI & data teams we work with", same white-to-colour hover. Shared LogoMark component (components/ui/logo-mark.tsx) used by the hero row and the logo wall.
- Hero client logos now always in colour (transparent -dark versions), no hover.
- Logo links: every logo opens its site in a new tab (hero 4 + wall 12). CSS Corp links to movate.com (rebrand). Syntel (acquired by Atos) and NextGen left unlinked pending confirmation.
- AIxBlock logo on dark: X mark in their lime #E7FF00 (from aixblock.io CSS), wordmark white.
- BPO clips: 4 cuts from "Inside Our Monterrey BPO Operations Center" (Amalga Group, YouTube Zfk11uKzCv4), 0:53–1:37, in public/media/bpo (floor, desks, room, typing); branded shots skipped. src/data/bpoClips.ts shuffles them per page load; hero tile, BPO section, offerings, nav panel and marquee each take a different one.
- Vijayawada office card now plays the GCC rows clip (cabins clip shows a branded glass decal).
- Third-party footage (The Headquarters, Amalga): get permission or replace before launch.
- Push fix: podcast.mov (133MB) exceeded GitHub 100MB limit. Moved all unused originals from public/media/datacollection-videos to docs/reference/source-media/ (gitignored). public is now 23MB. User to redo the unpushed commit with git reset --soft origin/main.
- Navbar logo h-7 to h-8; footer logo h-8 to h-12.

## 12 Nov 2026 (evening): inner pages
- Built pages for every nav item, each hub with its own hero (from the design canvas directions): AI & Data = Sensor HUD over full-bleed footage (crosshair follows cursor); GCC = Cinema film player with chapter scrubber; BPO = Reel statement with video pills that widen on scroll; Industries = Perspective tilted 3D wall; Company = Globe with office pins, arcs and local clocks; Case Studies = Index outlined word + filters; detail pages = Split hero with scan line and focus readout. Contact page with the enquiry form (not wired yet).
- One template for all 13 service pages and 7 industry pages; copy in src/data/pages.ts from the copy doc. Company sub-routes (why, locations, careers) scroll to sections.
- Shared: heroes/parts.tsx (BlurWords, HeroCtas, SectionHead), shared/ServiceIndex (rows with cursor-following clip preview), shared/PointsGrid. Pages lazy-loaded per route; Lenis resets to top on route change.
- Legal pages (privacy, terms, cookies, accessibility) still show the placeholder.

## 13 Nov 2026: AI voice agents (BPO)
- BPO hub hero is now VoiceAgentHero: language tabs (English, French, Spanish, German, Hindi); a phone plays a two-voice delivery call while the transcript follows the audio and a dashboard fills in order, new slot, instruction and SMS confirmation; summary and CRM/Sheets cards complete at the end. Runs silently until the visitor presses play.
- VoiceLibrarySection ("Hear our voices"): 5 agents (Ava F, Priya F, Noah M, Arjun M, Leo M), each in 3–4 languages, with real waveforms; one audio element for the page. "Talk to an agent" card marked coming soon.
- Audio: 23 MP3s (1.6 MB) in public/media/voice, made with Piper TTS on the device. Scripts: docs/reference/voice-script.json, generator scripts/voice-synth.py, licences docs/reference/voice-licences.txt.
- LICENCES: Hindi voices (priyamvada, pratham: CC BY-NC-SA; rohan: IndicTTS) are non-commercial, so replace before launch (e.g. ElevenLabs). es_AR daniela, fr upmc and alba are share-alike or attribution licences; credit them or replace.
- Customer support page hero is now the phone mockup (BpoPhoneSection asHero).
- GitHub contributors: commits use cohortdata@MacBook-Pro-5.local (no git user.email), so GitHub cannot link them to an account.
- Voices remade for realism: Kokoro-82M (Apache-2.0) for American English (af_heart, af_bella, am_michael, am_fenrir), French female (ff_siwis), Spanish (ef_dora, em_alex) and Hindi (hf_alpha, hm_omega); Piper for German (kerstin, thorsten-high, both CC0) and French male (upmc pierre, CC BY-SA). Four agents x 3 languages, no voice reused. Each clip sits over a faint call-centre ambience (muffled distant voices + pink room tone, about 27 dB under speech). Generator: scripts/voice-synth.py (python3 voice-synth.py ambience|personas|calls), script in docs/reference/voice-script.json.

## 13 Nov 2026 (later): 2027 service pages
- Copy from ADEPT_2027_Services.docx lives in `src/data/services2027.ts`. The doc's internal notes (priorities, phases, partnership checks) are left out.
- New pages, each with a live demo hero (`heroes/live/`):
  - Finance & Accounting (`/bpo-managed-operations/finance-accounting`): invoice extraction and checks.
  - HR Global Services (`/bpo-managed-operations/hr-services`): candidate matching.
  - IPA (`/ai-data-services/process-automation`): document pipeline with a human-review branch.
  - Customer Experience / CXM (`/bpo-managed-operations/customer-experience`): omnichannel inbox with intent, sentiment and a suggested reply.
  - IT Help Desk (`/industries/it-help-desk`): tickets climbing L0–L3.
- New shared sections in `sections/service/`: TransformExplorer (traditional → AI table per area), SpotlightGrid, PlatformMarquee, RowList/NoteBand, ChipCloud and TierLadder.
- Routing: `/bpo-managed-operations/it-service-desk` redirects to `/industries/it-help-desk`. `CUSTOM_PAGES` in `data/pages.ts` keeps these slugs off the generic detail pages.
- Nav: BPO gains CXM and HR Global Services; Industries gains IT Help Desk & Tech Support.

## 13 Nov 2026 (night): media sections on the service pages
- Each 2027 service page gains 3–4 sections. There are three new section types in `sections/service/`:
  - ClipMosaic (+ MosaicSection): a bento of looping clips and photos with captions.
  - MediaStory: a split section with a clip or photo, a headline and numbered points.
  - ProcessRail: steps scroll while the matching photo stays pinned.
- Content lives in `src/data/servicesStories.ts`:
  - F&A: team mosaic, "Who we work with", "How we start".
  - HR: recruitment mosaic, "Where AI fits", HRIS operations.
  - IPA: "What we combine", "Inside an automation", "How a pilot runs".
  - CXM: omnichannel story, people mosaic, "Life of an interaction".
  - IT: delivery model, "Beyond the help desk", onboarding steps, ITSM tools by company type.
- Media in `public/media/services/`: 15 Pexels clips (8s, 720p, silent) and 20 Unsplash photos, credited in CREDITS.md. Originals are in `docs/reference/` (gitignored).

## 13 Nov 2026 (late): media sections on every page
- `src/data/pageExtras.ts` holds SERVICE_EXTRAS, INDUSTRY_EXTRAS and HUB_EXTRAS. `sections/service/PageExtras.tsx` renders them in a fixed order: story, mosaic, chips, steps, tools.
- All 10 template service pages get a story, a mosaic or chips, and steps. AI pages use the doc's AI/ML Data Operations section (lifecycle A–F and tools); data annotation and AI data ops also show the tools strip.
- All 7 industry pages get a story and a "where we help" mosaic linking to the matching services.
- Hubs:
  - AI: lifecycle steps and tools.
  - GCC: mosaic of what centres run.
  - BPO: mosaic linking CXM, HR, F&A and the IT help desk.
  - Industries: "How we work across industries" story.
  - Company: "How we work" mosaic.
- ClipMosaic tiles take an optional `href`.
- 17 more Pexels clips and 11 Unsplash photos are in `public/media/services` (credits updated). That folder is about 21 MB.
- Not yet extended: case studies and contact.

## 20 Nov 2026: navbar no longer gets stuck
- Mobile menu: smooth scrolling (Lenis) used to capture the wheel, so the open menu wouldn't scroll and the page behind it moved instead. Lenis now pauses while the menu is open (`data-lenis-prevent`, `overscroll-contain`).
- Resizing past 1024px with the mobile menu open used to leave `body { overflow: hidden }`. The menu now closes at the breakpoint.
- Desktop dropdown:
  - Hover logic runs for mouse pointers only.
  - Focus leaving the nav closes it; before, keyboard focus left it open.
  - A pointer move or tap outside closes it, as do the window losing focus and scrolling with the pointer away.
  - Route changes reset everything and blur the clicked link.
- Checked with a Playwright script: 14 cases (hover, sweep, scroll, compact island, link click, keyboard, back navigation, touch tablet, mobile menu wheel, resize). All pass. The old build failed 3 of them.

## 23 Nov 2026: Netlify deep links
- The deploy failures ("Unsupported repository type", 20–22 Nov) were the Netlify ↔ GitHub link. The user re-linked the repo, and adeptgic.com now serves the navbar fix.
- Inner pages returned 404 when opened directly or refreshed: there was no SPA fallback. Added `netlify.toml` with the build settings (npm run build → dist, Node 22), a `/* → /index.html 200` rewrite, and cache headers for /assets and /media.

## 26 Nov 2026: Physical AI page; navbar hover intent
- New page `/ai-data-services/physical-ai`, from Physical_AI_Website_content_1.docx. It's listed second in the AI & Data Services menu, in the AI hub's service list and in the footer. Sections live in `src/components/sections/physical/`, copy in `src/data/physicalAi.ts`.
  - Hero: episode review console. Robot teleop, human demonstration and multi-camera clips, an action timeline synced to the video (drag to scrub), and QA checks that tick off.
  - The 9-stage lifecycle track.
  - Explorer for the 8 services with all capabilities.
  - "Try the reviewer's view": a rubric scorer that feeds a benchmark board. The seeded rows are marked as examples.
  - Industries mosaic of robotics clips plus all 12 industries.
  - Why Adept (5), trust panel (6 approach items), the 4 anonymised engagements with the NDA note, the 4 engagement options and the Humanoids Summit banner.
- Media: 10 Pexels robotics clips (pa-*.mp4) in public/media/services, credited in CREDITS.md.
- Navbar:
  - Hover intent: panels open after a 140 ms rest, so passing over the nav doesn't drop a panel.
  - Focus restored by the browser after a mouse click no longer reopens a panel when you return to the tab. Focus now opens panels only when it's keyboard focus (`:focus-visible`).
  - Regression suite: 16 checks, all pass.
- ClipMosaic: tall tiles span two rows only from md up; on phones they were twice the screen height.
- Deep links confirmed working on adeptgic.com after the netlify.toml push.

## 27 Nov 2026: Physical AI on the homepage and in the menu
- The menu link already existed (second in AI & Data Services, live since da5d2f3). To make it stand out, it now has a "New" badge (desktop and mobile), and the AI dropdown's featured video card is Physical AI, linking to the page. NavLink takes an optional `badge` and feature cards an optional `href`.
- Homepage: new `PhysicalAiSection` right after "Training data, collected for your models." It has copy, capability chips and CTAs beside the live EpisodeDemo console from the Physical AI hero.
- EpisodeDemo: the episode label truncates on phones so it no longer overlaps the timer.

## 28 Nov 2026: data catalogue and dataset voice samples
- New Appen-style catalogue in `src/components/sections/catalog/DataCatalog.tsx`, with data in `src/data/datasets.ts`. It has 25 datasets: 18 call-centre and 4 conversation datasets from the Adept dataset sheet, UK Consultation Audio (from the PDF), US Doctor–Patient Conversations (2,000 h) and Infographic Images (200,000).
  - Numbered category tabs, search, and Language / Domain / Transcript filters.
  - Rows expand into a description and spec sheet.
  - Add to quote, plus a floating "Request a quote (n)" button that opens a drawer. "Continue" goes to /contact?need=… with the datasets pre-filled; "Contact sales" does the same for one dataset.
  - The Drive sample links are not published.
- Placement: the homepage closing section (`<CtaSection catalog />`) shows the catalogue instead of the 3-field form; other pages keep the form. The AI & Data Services page has it right after the AI data / voice section (#data-catalog). The ContactPage message pre-fills from ?need=.
- Voice samples (the user confirmed the data owners cleared public playback): 5 clips in `public/media/datasets`, 7–11 s each, mono 64 kbps, loudness-normalised. They're on the rows and in a "Listen to samples" strip.
  - Each window was chosen from transcripts (the supplied XML/CSV, or faster-whisper), then the cut clip was re-transcribed to confirm it contains no names, numbers or health details.
  - Originals and working files are in docs/reference/datasets (gitignored).
- The AI hub's services heading now counts the services ("8 ways to work").

## 30 Nov 2026: full dataset catalogue, grouped by language; AI menu
- `src/data/datasets.ts` rebuilt from every tab of the "OTS Dataset Catalogue 2026" workbook. 40 rows in 8 categories:
  - Speech & Call Centre, grouped by language: Hindi, English, Tamil, Malayalam, Russian, Kannada, Marathi, Telugu, Spanish. The South Indian e-commerce set is split into its four languages.
  - Radio & Podcast (6 languages).
  - Medical Audio: one English group with the UK consultations, the US doctor–patient set, dictation and healthcare calls.
  - Medical Imaging: X-ray, MRI, CT, ultrasound (DICOM).
  - Egocentric Video (10), Video (4), Facial Data (5), Image Data (infographics).
- Grouped rows expand into a parts list, each part with its own specs and, where available, a sample. The filters are now Language, Domain and Region.
- Not published: Drive sample links, and the Video tab's named podcast samples (real people and channels).
- AI & Data Services menu: the "Overview" link is removed, so Physical AI is first. The panel heading still links to /ai-data-services.

## 30 Nov 2026: enquiries go to info@adeptgic.com
- The contact form now submits to Netlify Forms (form name "contact"). `src/lib/forms.ts` has sendForm and the mailto fallback. There's a hidden static copy of the form in index.html for deploy-time detection, plus a honeypot field, and the subject is "Website enquiry: <service>".
  - States: sending, sent (thank-you), error. On error, the visitor gets a mailto link to info@adeptgic.com with their details filled in.
- The short closing form on other pages has no contact fields, so it now opens /contact with its answers pre-filled instead of pretending to send.
- Catalogue quotes and "Contact sales" already land on /contact pre-filled, so every enquiry goes out through this one form.
- Setup needed in Netlify (one-time): Forms → enable form detection; then Forms → Form notifications → Email notification → info@adeptgic.com (form: contact).

## 30 Nov 2026: rotating homepage headline
- `RotatingHeadline.tsx` replaces the blur-in title. It cycles every 5 s through five two-line headlines (the original plus four new ones), with a 3D letter roll: letters rotate up on the X axis with a stagger and roll away upward on exit.
- Progress dashes under the headline show time to the next one and can be clicked to jump. Rotation pauses offscreen, in a hidden tab, and with reduced motion (which shows the first headline only).
- All headlines sit invisibly in one grid cell so the block keeps the tallest height and nothing below moves (checked at 1440 and 390 px). Screen readers and SEO get the first headline.
- The grey-fade gradient is applied per letter, because background-clip text doesn't paint through transformed children.
- Update: the headline animation now uses Magic UI's Text3DFlip cube technique (credit @AayushBharti). Each letter is a cube pivoting on its centre (translateZ ±0.5lh): the front face is the letter, the top face is an orange copy.
  - Headlines roll in and out on the X axis with a spring, staggered from the centre.
  - Hovering flips every cube to its orange face and snaps back, as in the reference.
  - The progress dashes are removed.

## 30 Nov 2026: QR video at adeptgic.com/video.mp4
- `public/video.mp4` is the Physical AI promo: 40 s, 1080p H.264/AAC, 44.6 MB, with the moov atom at the front so it streams immediately. Vite copies it to dist; Netlify serves the real file before the `/* → /index.html` rewrite.
- netlify.toml sets Content-Type video/mp4 and a 1-hour cache for it.
- Opening the URL plays the file in the browser's own video player. Chrome (desktop and Android) autoplays; iPhone Safari shows the video and needs one tap to play.

## 1 Dec 2026: GCC moved into the Industries menu
- "GCC Services" is no longer a top-level menu item (desktop and mobile). Its four links (overview, Setup & Operations, Dedicated Offshore Teams, Technology & Managed Delivery) now open the Industries dropdown, ahead of the 8 industries.
- The Industries dropdown's featured card is now "Global Capability Centres in India" (team-office clip), linking to /gcc-services.
- The group lives on as `GCC_GROUP` in navigation.ts, so the footer keeps its GCC Services column. All GCC pages and URLs are unchanged.

## 2 Dec 2026: SEO phases 1–3 (prerendering, per-page meta, structured data, dataset pages)
Plan and audit: "Adept GIC Website SEO Audit & Plan" (Claude Doc).

**Phase 1: technical**
- Every page is prerendered to static HTML at build time. `npm run build` now runs: client build → SSR build of `src/entry-server.tsx` (React `renderToPipeableStream` + StaticRouter, waits for every lazy chunk) → `scripts/prerender.mjs`.
- The script writes `dist/<route>.html` per page, `dist/404.html`, `sitemap.xml`, `robots.txt`, `llms.txt` and `_redirects` (one clean-URL rewrite per page, plus old-URL 301s). Netlify serves 404.html with a real 404 status for unknown paths, so there are no more soft 404s.
- The browser hydrates the prerendered HTML (`hydrateRoot` in main.tsx). Homepage sections that mount on scroll (`Deferred`) are rendered in full on the server so crawlers get their text; in the browser they still mount on scroll, and their own Suspense boundary keeps that difference local.
- Per-page SEO lives in `src/seo/meta.ts`: title, description, keywords, canonical, robots, Open Graph and Twitter tags, and JSON-LD. `components/seo/SeoHead.tsx` updates `<head>` on client-side navigation; it loads the SEO data only after the first navigation.
- The duplicate company URLs (/company/about, /why-adept-gic, /locations, /careers) canonicalise to /company and stay out of the sitemap.
- netlify.toml: the `/* → /index.html` catch-all is gone (it caused the soft 404s). www now 301s to the apex. `/video.mp4` carries `X-Robots-Tag: noindex`.
- robots.txt allows every crawler, including the named AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot and others). It blocks `/contact?` query variants and `/video.mp4`.
- Share images are in `public/og/` (default, physical-ai, ai-data, datasets, gcc, bpo, industries; 1200×630 JPEG).
- `usePageTitle` is removed; titles come from meta.ts.
- `body { overflow-x: clip }` stops slide-in elements (MediaStory) from making pages scroll sideways.

**Phase 2: on-page and structured data**
- Each page targets one keyword in its title and description. The keyword map is in meta.ts, and titles stay at 60 characters or fewer including " | Adept GIC".
- JSON-LD on every page: Organization (four offices, contact points), plus WebPage (or AboutPage / ContactPage) and BreadcrumbList. The homepage adds WebSite, the 19 service pages add Service, and /ai-data-services adds DataCatalog.
- FAQ blocks are visible on 12 service pages, with FAQPage schema. Answers restate each page's own copy. The data is in `src/seo/faq.ts` and the block is rendered by `components/seo/PageFaq.tsx` with `<details>`, so answers are in the HTML.
- `/llms.txt` summarises the site, services and all datasets for AI assistants.
- Every image in the prerendered HTML has an alt attribute. MediaStory images now use their caption as alt text.

**Phase 3: content**
- 40 dataset pages at `/ai-data-services/datasets/<slug>` (`pages/DatasetPage.tsx`). Each has key facts, a spec sheet, collections with sample players, quote and contact actions, a link to the matching custom-data service, related datasets, and Dataset schema (eligible for Google Dataset Search). Catalogue rows link to them.
- Interim privacy, terms, cookies and accessibility notices at /privacy, /terms, /cookies and /accessibility (noindex), so the footer links no longer 404. They state only what the site does today; the full policies still need writing and review.
- The 404 page is redesigned with links back into the three service areas.

**Still needed from the team:** official LinkedIn, Clutch and Crunchbase URLs (`SITE.sameAs` in meta.ts), the old site's URL list for 301s (`moved` in scripts/prerender.mjs), Search Console, Bing Webmaster and GA4 verification, real case studies, and full legal policies.
