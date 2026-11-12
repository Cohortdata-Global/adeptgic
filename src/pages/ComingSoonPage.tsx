import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

/** Temporary page for routes that are not built yet. */
export default function ComingSoonPage() {
  const { pathname } = useLocation();
  return (
    <section className="container flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-24">
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-brand">In progress</span>
      <h1 className="text-5xl font-medium tracking-[-0.05em] md:text-7xl">This page is being rebuilt.</h1>
      <p className="font-mono text-sm text-zinc-500">{pathname}</p>
      <Button asChild variant="outline">
        <Link to="/">Back to the homepage</Link>
      </Button>
    </section>
  );
}
