import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PageShell mainClassName="items-center justify-center py-16 sm:py-24">
      <section className="mx-auto flex w-full max-w-md flex-col items-center text-center">
        <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 font-mono text-xs font-medium tracking-wider text-muted-foreground">
          404
        </span>

        <h1 className="mt-5 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="size-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/roadmap">
              <Compass className="size-4" />
              Explore Roadmaps
            </Link>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
