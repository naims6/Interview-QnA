import Link from "next/link";
import { ArrowUpRight, Home } from "lucide-react";
import { GoBackButton, NotFoundPath } from "@/components/NotFoundControls";
import { PageShell } from "@/components/PageShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const WORKSPACE_ROUTES = [
  {
    href: "/interview-questions",
    label: "Interview Questions",
    description: "Curated Q&A across engineering tracks",
  },
  {
    href: "/roadmap",
    label: "Learning Roadmaps",
    description: "Structured paths and progress tracking",
  },
  {
    href: "/mock-interview",
    label: "Mock Interview",
    description: "Practice sessions with instant feedback",
  },
  {
    href: "/job-tracker",
    label: "Job Tracker",
    description: "Manage applications and interview stages",
  },
] as const;

export default function NotFound() {
  return (
    <PageShell
      contentMaxWidthClass="max-w-4xl"
      mainClassName="justify-center py-12 sm:py-20"
    >
      <section className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
        <div className="flex flex-col items-start">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">404</Badge>
            <NotFoundPath />
          </div>

          <h1 className="mt-5 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Page not found
          </h1>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            The route you requested doesn&apos;t exist or may have moved. Head
            back home or jump directly to a workspace.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link href="/">
                <Home className="size-4" />
                Back to Home
              </Link>
            </Button>
            <GoBackButton />
          </div>
        </div>

        <Card padding="none">
          <div className="border-b border-border px-4 py-3">
            <p className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Workspaces
            </p>
          </div>
          <nav aria-label="Suggested workspaces">
            <ul className="divide-y divide-border">
              {WORKSPACE_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors duration-150 hover:bg-accent/50 focus-visible:bg-accent/50 focus-visible:outline-none"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        {route.label}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {route.description}
                      </p>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Card>
      </section>
    </PageShell>
  );
}
