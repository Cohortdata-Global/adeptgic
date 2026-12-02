import { PassThrough } from "node:stream";
import { StrictMode } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export { headFor, allRoutes, sitemapXml, robotsTxt, llmsTxt } from "./seo/meta";

/** Renders one route to HTML, waiting for every lazy chunk so the full page is in the output. */
export function render(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let html = "";
    const sink = new PassThrough();
    sink.on("data", (c) => (html += c));
    sink.on("end", () => resolve(html));
    const { pipe } = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
        </StaticRouter>
      </StrictMode>,
      {
        onAllReady: () => pipe(sink),
        onShellError: reject,
        onError: (e) => console.error(`  render error on ${url}:`, e),
      },
    );
  });
}
