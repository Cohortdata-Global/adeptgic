// Client logo wall. `href` opens the client's site in a new tab; Syntel (now part of Atos) and NextGen have no link until confirmed.
// CSS Corp rebranded as Movate, so it links there.
// Logos are trimmed, transparent files in public/media/clients.
// `short` is the label shown on hover when the full name is long. `h` is the logo height in px on desktop, tuned so wide and tall marks look the same size.
export type ClientLogo = { name: string; src: string; h: number; href?: string; short?: string };

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "TELUS", href: "https://www.telusdigital.com/", src: "/media/clients/telus.svg", h: 26 },
  { name: "AT&T", href: "https://www.att.com/", src: "/media/clients/att.png", h: 38 },
  { name: "Walmart", href: "https://www.walmart.com/", src: "/media/clients/walmart.png", h: 30 },
  { name: "Tata Consultancy Services", href: "https://www.tcs.com/", short: "TCS", src: "/media/clients/tcs.png", h: 32 },
  { name: "Hexaware", href: "https://hexaware.com/", src: "/media/clients/hexaware.png", h: 40 },
  { name: "Keurig Dr Pepper", href: "https://www.keurigdrpepper.com/", src: "/media/clients/keurig-dr-pepper.png", h: 36 },
  { name: "Syntel", src: "/media/clients/syntel.png", h: 34 },
  { name: "Tavant", href: "https://www.tavant.com/", src: "/media/clients/tavant.png", h: 22 },
  { name: "CSS Corp", href: "https://www.movate.com/", src: "/media/clients/csscorp.png", h: 30 },
  { name: "NextGen", src: "/media/clients/nextgen.png", h: 26 },
  { name: "Computer Aid, Inc.", href: "https://www.cai.io/", short: "Computer Aid", src: "/media/clients/cai.png", h: 44 },
  { name: "Consolidated Electrical Distributors", href: "https://www.ced.com/", short: "CED", src: "/media/clients/ced.png", h: 36 },
  { name: "Colusa Medical Center", href: "https://www.colusamedicalcenter.org/", short: "Colusa Medical", src: "/media/clients/colusa.png", h: 32 },
  { name: "Amazio", href: "https://amazio.com/", src: "/media/clients/amazio.png", h: 22 },
];

/** The four AI and data clients shown under the hero. */
export const HERO_CLIENTS: ClientLogo[] = [
  { name: "TELUS Digital", href: "https://www.telusdigital.com/", src: "/media/clients/telus.svg", h: 28 },
  { name: "Amazio", href: "https://amazio.com/", src: "/media/clients/amazio.png", h: 24 },
  { name: "AIxBlock", href: "https://aixblock.io/", src: "/media/clients/aixblock.png", h: 30 },
  { name: "Modern Signal", href: "https://www.modernsignal.com/", src: "/media/clients/modern-signal.png", h: 26 },
];
