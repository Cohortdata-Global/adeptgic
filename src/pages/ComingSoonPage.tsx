import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

/** Not-found page. Prerendered as 404.html, which Netlify serves with a 404 status for unknown paths. */
export default function ComingSoonPage() {
  return (
    <section className="container flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-24">
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-brand">404</span>
      <h1 className="text-5xl font-medium tracking-[-0.05em] md:text-7xl">This page doesn’t exist.</h1>
      <p className="max-w-[52ch] text-zinc-400">The link may be old or mistyped. Explore our services below, or head back to the homepage.</p>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/">Back to the homepage</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/ai-data-services">AI & Data Services</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/gcc-services">GCC Services</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/bpo-managed-operations">BPO & Managed Operations</Link>
        </Button>
      </div>
    </section>
  );
}
