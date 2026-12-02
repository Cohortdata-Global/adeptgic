// Prerenders every route to static HTML after `vite build`, so each URL ships its own content and SEO tags.
// Run by `npm run build`: client build -> SSR build (dist-ssr) -> this script.
//   - dist/<route>.html for each page (dist/index.html for "/"), with per-page title, meta, canonical, OG and JSON-LD
//   - dist/404.html (served by Netlify with a 404 status for unknown paths)
//   - dist/sitemap.xml, dist/robots.txt, dist/llms.txt
//   - dist/_redirects: clean-URL rewrites for every page and old-URL 301s
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssr = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
if (!template.includes("<!--seo:start-->")) throw new Error("index.html is missing the <!--seo:start--> marker");

const page = (route, body) =>
  template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, ssr.headFor(route))
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);

const fileFor = (route) => (route === "/" ? "index.html" : `${route.slice(1)}.html`);
const routes = ssr.allRoutes();
const redirects = [];
let bytes = 0;

for (const route of routes) {
  const body = await ssr.render(route);
  const html = page(route, body);
  const file = path.join(dist, fileFor(route));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  bytes += html.length;
  // Netlify matches rules with or without a trailing slash, so this also covers /route/ (canonical stays /route).
  if (route !== "/") redirects.push(`${route}  /${fileFor(route)}  200`);
}

// Not-found page (any path the router doesn't know renders it).
fs.writeFileSync(path.join(dist, "404.html"), page("/__not-found__", await ssr.render("/__not-found__")));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, "sitemap.xml"), ssr.sitemapXml(today));
fs.writeFileSync(path.join(dist, "robots.txt"), ssr.robotsTxt());
fs.writeFileSync(path.join(dist, "llms.txt"), ssr.llmsTxt());

// Old URLs. Add the previous site's paths here as  /old-path  /new-path  301
const moved = ["/bpo-managed-operations/it-service-desk  /industries/it-help-desk  301"];
fs.writeFileSync(path.join(dist, "_redirects"), [...moved, ...redirects].join("\n") + "\n");

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`prerendered ${routes.length} pages + 404 (${Math.round(bytes / 1024)} KB of HTML), sitemap, robots.txt, llms.txt, _redirects`);
