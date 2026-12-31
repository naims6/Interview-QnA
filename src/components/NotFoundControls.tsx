"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotFoundPath() {
  const pathname = usePathname();

  if (!pathname) {
    return null;
  }

  return (
    <code className="max-w-full truncate rounded-md border border-border bg-code-bg px-2 py-0.5 font-mono text-xs text-code-foreground">
      {pathname}
    </code>
  );
}

export function GoBackButton() {
  const router = useRouter();

  return (
    <Button type="button" variant="outline" onClick={() => router.back()}>
      <ArrowLeft className="size-4" />
      Go back
    </Button>
  );
}
